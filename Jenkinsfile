pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Code checkout completed'
            }
        }

        stage('Build Backend Image') {
            steps {
                sh 'docker build -t task-backend:1.0 ./backend'
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh 'docker build -t task-frontend:1.0 ./frontend'
            }
        }

        stage('Load Images Into KIND') {
            steps {
                sh 'kind load docker-image task-backend:1.0 --name task-cluster'
                sh 'kind load docker-image task-frontend:1.0 --name task-cluster'
            }
        }

        stage('Deploy To Kubernetes') {
            steps {
                sh 'kubectl apply -f k8s/mongo.yaml'
                sh 'kubectl apply -f k8s/backend.yaml'
                sh 'kubectl apply -f k8s/frontend.yaml'
                sh 'kubectl rollout restart deployment task-backend'
                sh 'kubectl rollout restart deployment task-frontend'
                sh 'kubectl get pods'
                sh 'kubectl get svc'
            }
        }
    }
}
