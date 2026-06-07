pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Récupération du code depuis GitHub'
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t mon-app-hafsa .'
            }
        }

        stage('Install') {
            steps {
                sh 'docker run --rm mon-app-hafsa npm ci'
            }
        }

        stage('Export HTML Static') {
            steps {
                sh 'docker run --rm -e NEXT_PUBLIC_BASE_PATH=/mon-app-hafsa mon-app-hafsa npm run build'
            }
        }

        stage('Deploy GitHub Pages') {
            steps {
                echo 'Déploiement GitHub Pages à configurer'
            }
        }
    }
}