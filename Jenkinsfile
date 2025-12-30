pipeline {
  agent any

  stages {
    stage('Checkout Code') {
      steps {
        git 'https://github.com/your-username/node-app.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        sh 'npm install'
      }
    }

    stage('Build Docker Image') {
      steps {
        sh 'docker build -t node-jenkins-app .'
      }
    }

    stage('Run Container') {
      steps {
        sh '''
        docker rm -f nodeapp || true
        docker run -d -p 3000:3000 --name nodeapp node-jenkins-app
        '''
      }
    }
  }
}
