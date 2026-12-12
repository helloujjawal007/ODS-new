import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "terraform-modular-aws-ecs-infrastructure-ci-cd",
  "metaTitle": "Modular Terraform for AWS ECS",
  "title": "Modular Terraform Infrastructure for Multi-AZ AWS ECS Services and CI/CD",
  "excerpt": "Structuring reusable Terraform child modules with OIDC GitHub Actions credentials, remote state locking, VPC private subnets, and blue/green Fargate service rollouts.",
  "category": "Performance",
  "publishedAt": "November 28, 2026",
  "publishedAtIso": "2026-11-28T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_nov28_terraform_aws_ecs.webp",
  "pillar": "cloud-devops",
  "toc": [
    {
      "id": "state-isolation-oidc",
      "title": "Environment State Isolation & Short-Lived OIDC"
    },
    {
      "id": "ecs-fargate-module-boundaries",
      "title": "ECS Fargate & Least-Privilege IAM Modules"
    },
    {
      "id": "circuit-breaker-rollbacks",
      "title": "Deployment Circuit Breakers & Auto-Rollback"
    }
  ],
  "content": "\n## Environment State Isolation & Short-Lived OIDC\n\nSharing a single monolithic Terraform state file across staging, database networking, and production ECS clusters creates unnecessary blast radius whenever an engineer runs a plan. Inside our [Cloud & DevOps Practice](/services/cloud-devops/), teams separate networking, data stores, and compute services into layered state keys stored remotely with DynamoDB or native S3 locking.\n\nLong-lived static IAM access keys in GitHub Secrets create unnecessary exposure risk. Configure AWS IAM OIDC identity providers so CI runners mint ephemeral 15-minute role tokens bound exclusively to protected branches and repository identities.\n\n## ECS Fargate & Least-Privilege IAM Modules\n\nAvoid passing monolithic variable blocks into fragile templates. Wrap repeatable container primitives (ALB target groups, ECS Task Definitions, CloudWatch Log groups with retention ceilings, and scoped execution vs. task roles) in versioned internal modules following [HashiCorp Terraform Module Standards](https://developer.hashicorp.com/terraform/language/modules/develop).\n\n```hcl\nresource \"aws_ecs_service\" \"web\" {\n  name            = \"${var.env}-web-service\"\n  cluster         = var.cluster_id\n  task_definition = aws_ecs_task_definition.web.arn\n  desired_count   = var.desired_count\n  launch_type     = \"FARGATE\"\n\n  deployment_circuit_breaker {\n    enable   = true\n    rollback = true\n  }\n}\n```\n\n## Deployment Circuit Breakers & Auto-Rollback\n\nWhen a misconfigured environment variable or failing container health probe breaks startup in a new task revision, AWS ECS `deployment_circuit_breaker` halts replacement and rolls traffic automatically back to the last healthy revision per [Amazon ECS Deployment Docs](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html). Pair multi-AZ private subnet placement with target-tracking CPU and request-count scaling so sudden traffic bursts provision tasks smoothly.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
