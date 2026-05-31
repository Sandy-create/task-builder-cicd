pipeline {
    agent any

    environment {
        IMAGE_NAME_FRONTEND = "task-frontend:latest"
        IMAGE_NAME_BACKEND = "task-backend:latest"
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                url: 'https://github.com/Sandy-create/task-builder-cicd.git'
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME_FRONTEND ./frontend'
            }
        }

        stage('Build Backend Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME_BACKEND ./backend'
            }
        }

        stage('Load Images Into KIND') {
            steps {
                sh 'kind load docker-image $IMAGE_NAME_FRONTEND --name task-cluster'
                sh 'kind load docker-image $IMAGE_NAME_BACKEND --name task-cluster'
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh 'kubectl apply -f k8s/'
                sh 'kubectl rollout restart deployment task-frontend'
                sh 'kubectl rollout restart deployment task-backend'
            }
        }

        stage('Verify Pods') {
            steps {
                sh 'kubectl get pods'
                sh 'kubectl get svc'
            }
        }
    }
}
