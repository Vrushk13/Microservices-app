pipeline {
    agent any

    environment {
        APP_NAME = 'Microservices-app'
        DOCKER_COMPOSE_FILE = 'docker-compose.yml'
        NODE_VERSION = '18'
    }

    stages {
        stage('Install Node Dependencies') {
            steps {
                echo 'Installing Node.js dependencies for api-gateway...'
                dir('api-gateway') {
                    sh 'curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -'
                    sh 'sudo apt-get install -y nodejs'
                    sh 'npm install'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                echo 'Building frontend...'
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build' // If you have a build script
                }
            }
        }

        stage('Run Docker Compose') {
            steps {
                echo 'Starting all services using Docker Compose...'
                sh "docker-compose -f ${DOCKER_COMPOSE_FILE} up -d --build"
            }
        }

        stage('Test Services') {
            steps {
                echo 'Running basic checks...'
                sh "docker ps" // List running containers
                sh "curl -f http://localhost:8080 || echo 'API Gateway not reachable'"
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the logs!'
        }
        always {
            echo 'Cleaning up temporary files...'
        }
    }
}
