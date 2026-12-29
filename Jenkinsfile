pipeline {
  agent any

    environment {
        FRONTEND_IMAGE = 'karthepan19/frontend:latest'
        BACKEND_IMAGE  = 'karthepan19/backend:latest'
        KUBECONFIG     = '/var/lib/jenkins/.kube/config'
    }

    stages {
        stage('GitHub Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: 'sample_project',
                    url: 'https://github.com/karthepan/sample-project.git'
            }
        }

        stage('Build Images') {
            steps {
                sh '''
                docker-compose up -d
                '''
            }
        }

        stage('Deploy to Minikube') {
            steps {
                sh '''
                kubectl apply -f k8s/backdeployment.yml
                kubectl apply -f k8s/frontdeployment.yml
                kubectl apply -f k8s/service.yml
                kubectl rollout restart deployment
                kubectl rollout status deployment --timeout=120s
                kubectl get pods
                kubectl get svc frontend-service
                '''
            }
        }
    }

    post {
        success {
            echo 'Build and Kubernetes deployment succeeded.'
        }
        failure {
            echo 'Pipeline failed. Check the stage logs above for details.'
        }
    }
}
