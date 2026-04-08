provider "aws" {
  region = "eu-north-1"
}

# Frontend repo
resource "aws_ecr_repository" "frontend" {
  name = "frontend"
}

# API Gateway repo
resource "aws_ecr_repository" "api_gateway" {
  name = "api-gateway"
}

# Product Service repo
resource "aws_ecr_repository" "product_service" {
  name = "product-service"
}

# User Service repo
resource "aws_ecr_repository" "user_service" {
  name = "user-service"
}
