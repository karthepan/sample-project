pipeline {
    agent any
    stages {
        stage('github') {
            steps {
                git branch: 'main', credentialsId: 'sample_project', url: 'https://github.com/karthepan/sample-project.git'
            }
        }
        stage('build') {
            steps {
                sh 'docker-compose up -d --build ./sample-project'
            }
        }
    }
}
