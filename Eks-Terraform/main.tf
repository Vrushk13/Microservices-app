provider "aws" {
  region = "ap-south-1"
}

module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  version = "~> 20.0"   # ✅ VERY IMPORTANT
  cluster_name    = "microservices-cluster"
  cluster_version = "1.29"

  vpc_id = "vpc-02f0f4995145bdb2e"

subnet_ids = [
  "subnet-00bd37074cf6dcd8d",
  "subnet-05922e1ac4f23d413"
]
cluster_endpoint_public_access  = true   # ✅ ADD THIS
  cluster_endpoint_private_access = false  # ✅ ADD THIS
# 🔥 THIS FIXES YOUR ISSUE
  enable_cluster_creator_admin_permissions = true




  eks_managed_node_groups = {
    default = {
      desired_size = 2
      max_size     = 3
      min_size     = 1

      instance_types = ["t3.small"]
    }
  }
}
