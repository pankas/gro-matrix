import httpx
from typing import Dict, List, Optional, Any
from datetime import datetime, timedelta
import logging
from ..config import settings

logger = logging.getLogger(__name__)

class JiraConnector:
    """Connector for Jira API to collect project management metrics"""
    
    def __init__(self, server_url: Optional[str] = None, api_token: Optional[str] = None):
        self.server_url = server_url or settings.JIRA_SERVER_URL
        self.api_token = api_token or settings.JIRA_API_TOKEN
        
        if not self.server_url or not self.api_token:
            raise ValueError("Jira server URL and API token are required")
        
        # Remove trailing slash if present
        self.server_url = self.server_url.rstrip('/')
        self.base_url = f"{self.server_url}/rest/api/3"
        
        self.headers = {
            "Authorization": f"Basic {self.api_token}",
            "Accept": "application/json",
            "Content-Type": "application/json"
        }
    
    async def get_user_issues(
        self,
        username: str,
        project_keys: Optional[List[str]] = None,
        days_back: int = 30
    ) -> List[Dict[str, Any]]:
        """Get issues assigned to or created by a specific user"""
        try:
            since = datetime.utcnow() - timedelta(days=days_back)
            since_str = since.strftime("%Y-%m-%d")
            
            # Build JQL query
            jql_parts = [
                f"updated >= '{since_str}'",
                f"(assignee = {username} OR reporter = {username})"
            ]
            
            if project_keys:
                project_filter = f"project in ({','.join(project_keys)})"
                jql_parts.append(project_filter)
            
            jql = " AND ".join(jql_parts)
            
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/search"
                params = {
                    "jql": jql,
                    "maxResults": 1000,
                    "fields": "summary,description,issuetype,priority,status,assignee,reporter,created,updated,resolutiondate,storypoints,customfield_10016"  # story points field
                }
                
                response = await client.post(url, headers=self.headers, json={"jql": jql, "maxResults": 1000})
                response.raise_for_status()
                
                data = response.json()
                return data.get("issues", [])
                
        except Exception as e:
            logger.error(f"Error fetching Jira issues for {username}: {e}")
            return []
    
    async def get_issue_details(
        self,
        issue_key: str
    ) -> Optional[Dict[str, Any]]:
        """Get detailed information about a specific issue"""
        try:
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/issue/{issue_key}"
                params = {
                    "fields": "summary,description,issuetype,priority,status,assignee,reporter,created,updated,resolutiondate,storypoints,customfield_10016,comment"
                }
                
                response = await client.get(url, headers=self.headers, params=params)
                response.raise_for_status()
                
                return response.json()
                
        except Exception as e:
            logger.error(f"Error fetching Jira issue {issue_key}: {e}")
            return None
    
    async def get_user_worklog(
        self,
        username: str,
        days_back: int = 30
    ) -> List[Dict[str, Any]]:
        """Get worklog entries for a specific user"""
        try:
            since = datetime.utcnow() - timedelta(days=days_back)
            since_str = since.strftime("%Y-%m-%d")
            
            # Build JQL query for issues with worklog
            jql = f"worklogDate >= '{since_str}' AND worklogAuthor = {username}"
            
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/search"
                params = {
                    "jql": jql,
                    "maxResults": 1000,
                    "fields": "worklog"
                }
                
                response = await client.post(url, headers=self.headers, json={"jql": jql, "maxResults": 1000})
                response.raise_for_status()
                
                data = response.json()
                issues = data.get("issues", [])
                
                # Extract worklog entries
                worklog_entries = []
                for issue in issues:
                    worklog = issue.get("fields", {}).get("worklog", {})
                    if worklog and "worklogs" in worklog:
                        for entry in worklog["worklogs"]:
                            if entry.get("author", {}).get("name") == username:
                                worklog_entries.append({
                                    "issue_key": issue["key"],
                                    "time_spent": entry.get("timeSpentSeconds", 0),
                                    "started": entry.get("started", ""),
                                    "comment": entry.get("comment", "")
                                })
                
                return worklog_entries
                
        except Exception as e:
            logger.error(f"Error fetching Jira worklog for {username}: {e}")
            return []
    
    async def get_project_metrics(
        self,
        project_keys: List[str],
        days_back: int = 30
    ) -> Dict[str, Any]:
        """Get overall project metrics for comparison"""
        try:
            since = datetime.utcnow() - timedelta(days=days_back)
            since_str = since.strftime("%Y-%m-%d")
            
            jql = f"project in ({','.join(project_keys)}) AND updated >= '{since_str}'"
            
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/search"
                params = {
                    "jql": jql,
                    "maxResults": 1000,
                    "fields": "issuetype,priority,status,storypoints"
                }
                
                response = await client.post(url, headers=self.headers, json={"jql": jql, "maxResults": 1000})
                response.raise_for_status()
                
                data = response.json()
                issues = data.get("issues", [])
                
                # Calculate project metrics
                total_issues = len(issues)
                total_story_points = 0
                issue_types = {}
                priorities = {}
                statuses = {}
                
                for issue in issues:
                    fields = issue.get("fields", {})
                    
                    # Story points
                    story_points = fields.get("customfield_10016") or fields.get("storypoints", 0)
                    if story_points:
                        total_story_points += float(story_points)
                    
                    # Issue types
                    issue_type = fields.get("issuetype", {}).get("name", "Unknown")
                    issue_types[issue_type] = issue_types.get(issue_type, 0) + 1
                    
                    # Priorities
                    priority = fields.get("priority", {}).get("name", "Unknown")
                    priorities[priority] = priorities.get(priority, 0) + 1
                    
                    # Statuses
                    status = fields.get("status", {}).get("name", "Unknown")
                    statuses[status] = statuses.get(status, 0) + 1
                
                return {
                    "total_issues": total_issues,
                    "total_story_points": total_story_points,
                    "avg_story_points": total_story_points / total_issues if total_issues > 0 else 0,
                    "issue_types": issue_types,
                    "priorities": priorities,
                    "statuses": statuses
                }
                
        except Exception as e:
            logger.error(f"Error fetching Jira project metrics: {e}")
            return {}
    
    def calculate_issue_metrics(self, issues: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Calculate metrics from Jira issue data"""
        if not issues:
            return {
                "total_tickets": 0,
                "avg_story_points": 0,
                "high_priority_tickets": 0,
                "feature_tickets": 0,
                "bug_tickets": 0,
                "refactor_tickets": 0,
                "tickets_created": 0,
                "tickets_assigned": 0,
                "initiative_ratio": 0
            }
        
        total_tickets = len(issues)
        total_story_points = 0
        high_priority_tickets = 0
        feature_tickets = 0
        bug_tickets = 0
        refactor_tickets = 0
        tickets_created = 0
        tickets_assigned = 0
        
        for issue in issues:
            fields = issue.get("fields", {})
            
            # Story points
            story_points = fields.get("customfield_10016") or fields.get("storypoints", 0)
            if story_points:
                total_story_points += float(story_points)
            
            # Priority
            priority = fields.get("priority", {}).get("name", "").lower()
            if priority in ["highest", "high", "critical"]:
                high_priority_tickets += 1
            
            # Issue type
            issue_type = fields.get("issuetype", {}).get("name", "").lower()
            if "feature" in issue_type or "story" in issue_type:
                feature_tickets += 1
            elif "bug" in issue_type:
                bug_tickets += 1
            elif "refactor" in issue_type or "improvement" in issue_type:
                refactor_tickets += 1
            
            # Created vs assigned
            if fields.get("reporter", {}).get("name") == fields.get("assignee", {}).get("name"):
                tickets_created += 1
            else:
                tickets_assigned += 1
        
        avg_story_points = total_story_points / total_tickets if total_tickets > 0 else 0
        initiative_ratio = tickets_created / total_tickets if total_tickets > 0 else 0
        
        return {
            "total_tickets": total_tickets,
            "avg_story_points": avg_story_points,
            "high_priority_tickets": high_priority_tickets,
            "feature_tickets": feature_tickets,
            "bug_tickets": bug_tickets,
            "refactor_tickets": refactor_tickets,
            "tickets_created": tickets_created,
            "tickets_assigned": tickets_assigned,
            "initiative_ratio": initiative_ratio
        }
    
    def calculate_worklog_metrics(self, worklog_entries: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Calculate metrics from worklog data"""
        if not worklog_entries:
            return {
                "total_time_spent": 0,
                "avg_time_per_issue": 0,
                "worklog_frequency": 0
            }
        
        total_time_spent = sum(entry.get("time_spent", 0) for entry in worklog_entries)
        unique_issues = len(set(entry.get("issue_key") for entry in worklog_entries))
        
        avg_time_per_issue = total_time_spent / unique_issues if unique_issues > 0 else 0
        
        # Calculate worklog frequency (entries per week)
        if len(worklog_entries) >= 2:
            # Parse dates and calculate frequency
            dates = []
            for entry in worklog_entries:
                try:
                    date_str = entry.get("started", "")
                    if date_str:
                        date = datetime.fromisoformat(date_str.replace("Z", "+00:00"))
                        dates.append(date)
                except:
                    continue
            
            if dates:
                dates.sort()
                time_span = (dates[-1] - dates[0]).total_seconds() / (7 * 24 * 3600)  # weeks
                worklog_frequency = len(worklog_entries) / time_span if time_span > 0 else 0
            else:
                worklog_frequency = 0
        else:
            worklog_frequency = 0
        
        return {
            "total_time_spent": total_time_spent,
            "avg_time_per_issue": avg_time_per_issue,
            "worklog_frequency": worklog_frequency
        }
    
    async def collect_employee_data(
        self,
        username: str,
        project_keys: Optional[List[str]] = None,
        days_back: int = 30
    ) -> Dict[str, Any]:
        """Collect comprehensive data for an employee from Jira"""
        # Get issues
        issues = await self.get_user_issues(username, project_keys, days_back)
        
        # Get worklog
        worklog = await self.get_user_worklog(username, days_back)
        
        # Get project metrics for comparison
        if project_keys:
            project_metrics = await self.get_project_metrics(project_keys, days_back)
        else:
            project_metrics = {}
        
        # Calculate metrics
        issue_metrics = self.calculate_issue_metrics(issues)
        worklog_metrics = self.calculate_worklog_metrics(worklog)
        
        return {
            "issues": issue_metrics,
            "worklog": worklog_metrics,
            "project_metrics": project_metrics,
            "raw_data": {
                "issues": issues,
                "worklog": worklog
            }
        } 