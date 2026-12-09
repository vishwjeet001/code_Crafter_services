pipline {
    agent any

    environment {
        VERCEL_TOKEN = credentials('vercel-token')
    }

    stages {
        stage'(install') {
            steps {
                bat 'npm install'
            }
        }stage('test') {
            steps {
                echo ' skipping tests - no tests defined'
            }
        }stage('Build') {
            steps {
                bat 'npm run build'
            }
        }
        stage('Deploy') {
            steps {
                bat 'npx vercel --prod --yes --token=%VERCEL_TOKEN%'
            }
        }
    }
}