provider "aws" {
  region = "eu-north-1"
}
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"

  name = "eks-vpc"
  cidr = "10.0.0.0/16"

  azs = ["eu-north-1a", "eu-north-1b"]

  public_subnets = ["10.0.1.0/24", "10.0.2.0/24"]
  # 🔥 FIX
  map_public_ip_on_launch = true  

  
}
module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 20.0"

  cluster_name    = "microservices-cluster-eu"
  cluster_version = "1.28"

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.public_subnets

  cluster_endpoint_public_access  = true
  cluster_endpoint_private_access = false

  enable_cluster_creator_admin_permissions = true
 create_kms_key = false
cluster_encryption_config = []
#cluster_encryption_config = null
  eks_managed_node_groups = {
    default = {
      desired_size = 2
      max_size     = 3
      min_size     = 1
      instance_types = ["t3.small"]
         # ✅ ADD THIS (VERY IMPORTANT)
    ami_type = "AL2_x86_64"

             associate_public_ip_address = true
    }
  }
}
