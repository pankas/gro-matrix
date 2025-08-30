import httpx
from typing import Dict, List, Optional, Any
from datetime import datetime, timedelta
import logging
from ..config import settings

logger = logging.getLogger(__name__)

class GitHubConnector:
    """Connector for GitHub API to collect development metrics"""
    
    def __init__(self, api_token: Optional[str] = None):
        self.api_token = api_token or settings.GITHUB_API_TOKEN
        self.base_url = "https://api.github.com"
        self.headers = {
            "Authorization": f"token {self.api_token}",
            "Accept": "application/vnd.github.v3+json"
        }
    
    async def get_user_pull_requests(
        self,
        username: str,
        repo: str,
        state: str = "all",
        since: Optional[datetime] = None
    ) -> List[Dict[str, Any]]:
        """Get pull requests for a specific user"""
        try:
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/search/issues"
                params = {
                    "q": f"author:{username} repo:{repo} is:pr state:{state}",
                    "sort": "created",
                    "order": "desc",
                    "per_page": 100
                }
                
                if since:
                    params["q"] += f" created:>={since.strftime('%Y-%m-%d')}"
                
                response = await client.get(url, headers=self.headers, params=params)
                response.raise_for_status()
                
                data = response.json()
                return data.get("items", [])
                
        except Exception as e:
            logger.error(f"Error fetching GitHub PRs for {username}: {e}")
            return []
    
    async def get_pull_request_details(
        self,
        owner: str,
        repo: str,
        pr_number: int
    ) -> Optional[Dict[str, Any]]:
        """Get detailed information about a specific pull request"""
        try:
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/repos/{owner}/{repo}/pulls/{pr_number}"
                response = await client.get(url, headers=self.headers)
                response.raise_for_status()
                
                return response.json()
                
        except Exception as e:
            logger.error(f"Error fetching PR details for {owner}/{repo}#{pr_number}: {e}")
            return None
    
    async def get_pull_request_reviews(
        self,
        owner: str,
        repo: str,
        pr_number: int
    ) -> List[Dict[str, Any]]:
        """Get reviews for a specific pull request"""
        try:
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/repos/{owner}/{repo}/pulls/{pr_number}/reviews"
                response = await client.get(url, headers=self.headers)
                response.raise_for_status()
                
                return response.json()
                
        except Exception as e:
            logger.error(f"Error fetching PR reviews for {owner}/{repo}#{pr_number}: {e}")
            return []
    
    async def get_user_commits(
        self,
        username: str,
        repo: str,
        since: Optional[datetime] = None
    ) -> List[Dict[str, Any]]:
        """Get commits for a specific user"""
        try:
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/repos/{repo}/commits"
                params = {
                    "author": username,
                    "per_page": 100
                }
                
                if since:
                    params["since"] = since.isoformat()
                
                response = await client.get(url, headers=self.headers, params=params)
                response.raise_for_status()
                
                return response.json()
                
        except Exception as e:
            logger.error(f"Error fetching GitHub commits for {username}: {e}")
            return []
    
    async def get_repository_workflows(
        self,
        owner: str,
        repo: str,
        branch: str = "main"
    ) -> List[Dict[str, Any]]:
        """Get GitHub Actions workflow runs for a repository"""
        try:
            async with httpx.AsyncClient() as client:
                url = f"{self.base_url}/repos/{owner}/{repo}/actions/runs"
                params = {
                    "branch": branch,
                    "per_page": 100
                }
                
                response = await client.get(url, headers=self.headers, params=params)
                response.raise_for_status()
                
                data = response.json()
                return data.get("workflow_runs", [])
                
        except Exception as e:
            logger.error(f"Error fetching workflow runs for {owner}/{repo}: {e}")
            return []
    
    def calculate_pr_metrics(self, pull_requests: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Calculate metrics from pull request data"""
        if not pull_requests:
            return {
                "total_prs": 0,
                "prs_with_tickets": 0,
                "prs_with_descriptions": 0,
                "avg_pr_size": 0,
                "avg_review_cycle_time": 0,
                "build_success_rate": 0
            }
        
        total_prs = len(pull_requests)
        prs_with_tickets = 0
        prs_with_descriptions = 0
        total_additions = 0
        total_deletions = 0
        review_times = []
        
        for pr in pull_requests:
            # Check if PR has ticket reference
            body = pr.get("body", "")
            if any(keyword in body.lower() for keyword in ["fixes", "closes", "resolves", "addresses"]):
                prs_with_tickets += 1
            
            # Check if PR has description
            if body and len(body.strip()) > 10:
                prs_with_descriptions += 1
            
            # Calculate PR size
            additions = pr.get("additions", 0)
            deletions = pr.get("deletions", 0)
            total_additions += additions
            total_deletions += deletions
            
            # Calculate review cycle time
            created_at = datetime.fromisoformat(pr["created_at"].replace("Z", "+00:00"))
            if pr.get("merged_at"):
                merged_at = datetime.fromisoformat(pr["merged_at"].replace("Z", "+00:00"))
                review_time = (merged_at - created_at).total_seconds() / 3600  # hours
                review_times.append(review_time)
        
        avg_pr_size = (total_additions + total_deletions) / total_prs if total_prs > 0 else 0
        avg_review_cycle_time = sum(review_times) / len(review_times) if review_times else 0
        
        return {
            "total_prs": total_prs,
            "prs_with_tickets": prs_with_tickets,
            "prs_with_descriptions": prs_with_descriptions,
            "avg_pr_size": avg_pr_size,
            "avg_review_cycle_time": avg_review_cycle_time,
            "build_success_rate": 0  # Would need to integrate with CI/CD systems
        }
    
    def calculate_commit_metrics(self, commits: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Calculate metrics from commit data"""
        if not commits:
            return {
                "total_commits": 0,
                "avg_commit_size": 0,
                "commit_frequency": 0
            }
        
        total_commits = len(commits)
        total_changes = 0
        
        for commit in commits:
            stats = commit.get("stats", {})
            total_changes += stats.get("total", 0)
        
        avg_commit_size = total_changes / total_commits if total_commits > 0 else 0
        
        # Calculate commit frequency (commits per week)
        if len(commits) >= 2:
            first_commit = datetime.fromisoformat(commits[-1]["commit"]["author"]["date"].replace("Z", "+00:00"))
            last_commit = datetime.fromisoformat(commits[0]["commit"]["author"]["date"].replace("Z", "+00:00"))
            time_span = (last_commit - first_commit).total_seconds() / (7 * 24 * 3600)  # weeks
            commit_frequency = total_commits / time_span if time_span > 0 else 0
        else:
            commit_frequency = 0
        
        return {
            "total_commits": total_commits,
            "avg_commit_size": avg_commit_size,
            "commit_frequency": commit_frequency
        }
    
    async def collect_employee_data(
        self,
        username: str,
        repositories: List[str],
        days_back: int = 30
    ) -> Dict[str, Any]:
        """Collect comprehensive data for an employee from GitHub"""
        since = datetime.utcnow() - timedelta(days=days_back)
        
        all_prs = []
        all_commits = []
        
        for repo in repositories:
            # Extract owner and repo name
            if "/" in repo:
                owner, repo_name = repo.split("/", 1)
            else:
                owner = username
                repo_name = repo
            
            # Collect PRs
            prs = await self.get_user_pull_requests(username, repo, since=since)
            all_prs.extend(prs)
            
            # Collect commits
            commits = await self.get_user_commits(username, repo, since=since)
            all_commits.extend(commits)
        
        # Calculate metrics
        pr_metrics = self.calculate_pr_metrics(all_prs)
        commit_metrics = self.calculate_commit_metrics(all_commits)
        
        return {
            "pull_requests": pr_metrics,
            "commits": commit_metrics,
            "raw_data": {
                "pull_requests": all_prs,
                "commits": all_commits
            }
        } 