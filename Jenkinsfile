pipeline {
    agent any

    environment {
        DOCKER_COMPOSE_FILE = 'docker-compose.yml'
        AWS_REGION = 'ap-south-1'

        // ECR repos
        ECR_USER = '621703783626.dkr.ecr.ap-south-1.amazonaws.com/user-service'
        ECR_PRODUCT = '621703783626.dkr.ecr.ap-south-1.amazonaws.com/product-service'
        ECR_API = '621703783626.dkr.ecr.ap-south-1.amazonaws.com/api-gateway'
        ECR_FRONTEND = '621703783626.dkr.ecr.ap-south-1.amazonaws.com/frontend'
    }

    stages {

        stage('Lint & Unit Tests') {
            parallel {
                stage('User Service Tests') {
                    steps {
                        dir('user-service') {
                            sh 'npm install'
                            sh 'npm test'
                        }
                    }
                }
                stage('Product Service Tests') {
                    steps {
                        dir('product-service') {
                            sh 'npm install'
                            sh 'npm test'
                        }
                    }
                }
                stage('API Gateway Tests') {
                    steps {
                        dir('api-gateway') {
                            sh 'npm install'
                            sh 'npm test'
                        }
                    }
                }
                stage('Frontend Tests') {
                    steps {
                        dir('frontend') {
                            sh 'npm install'
                            sh 'npm test'
                        }
                    }
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                echo 'Building Docker images...'
                sh "docker compose -f ${DOCKER_COMPOSE_FILE} build --parallel"
            }
        }

        stage('Authenticate to AWS ECR') {
            steps {
                echo 'Logging into AWS ECR...'
                sh """
                    aws ecr get-login-password --region ${AWS_REGION} | docker login --username AWS --password-stdin 621703783626.dkr.ecr.ap-south-1.amazonaws.com
                """
            }
        }

        stage('Tag & Push Docker Images') {
            steps {
                script {
                    echo 'Tagging and pushing images to ECR...'

                    // User Service
                    sh "docker tag user-service:latest ${ECR_USER}:\${BUILD_NUMBER}"
                    sh "docker push ${ECR_USER}:\${BUILD_NUMBER}"

                    // Product Service
                    sh "docker tag product-service:latest ${ECR_PRODUCT}:\${BUILD_NUMBER}"
                    sh "docker push ${ECR_PRODUCT}:\${BUILD_NUMBER}"

                    // API Gateway
                    sh "docker tag api-gateway:latest ${ECR_API}:\${BUILD_NUMBER}"
                    sh "docker push ${ECR_API}:\${BUILD_NUMBER}"

                    // Frontend
                    sh "docker tag frontend:latest ${ECR_FRONTEND}:\${BUILD_NUMBER}"
                    sh "docker push ${ECR_FRONTEND}:\${BUILD_NUMBER}"
                }
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying services using Docker Compose...'
                sh "docker compose -f ${DOCKER_COMPOSE_FILE} up -d"
            }
        }
    }

    post {
        success {
            echo "Pipeline succeeded 🎉"
        }
        failure {
            echo "Pipeline failed 😞"
        }
        always {
            echo "Cleaning workspace..."
            sh "docker compose -f ${DOCKER_COMPOSE_FILE} down"
        }
    }
}
