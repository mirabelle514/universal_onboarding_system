export const workEnvironment = {
  junior: {
    macos: [
      { step: 'Install Homebrew', command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', description: 'Package manager for macOS. This will prompt for your password and may take several minutes to complete. Homebrew is essential for installing development tools on macOS.' },
      { step: 'Install Node.js', command: 'brew install node', description: 'JavaScript runtime environment. This installs both Node.js and npm (Node Package Manager). Verify installation with: node --version && npm --version' },
      { step: 'Install Git', command: 'brew install git', description: 'Version control system for tracking code changes. Essential for collaborating with your team. Verify with: git --version' },
      { step: 'Install VS Code', command: 'brew install --cask visual-studio-code', description: 'Primary code editor with excellent fullstack development support. After installation, install recommended extensions for both frontend and backend development.' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Set up Git identity with your actual name and company email. This will be used for all your commits. Replace "Your Name" with your actual name.' },
      { step: 'Install Database Tools', command: 'brew install postgresql', description: 'PostgreSQL database server for local development. Start with: brew services start postgresql' },
      { step: 'Install Chrome', command: 'brew install --cask google-chrome', description: 'Primary browser for development with excellent DevTools. Install React Developer Tools extension after installation.' },
      { step: 'Setup SSH Key', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'Generate SSH key for secure Git operations. Press Enter for default location, set a passphrase when prompted. Add to GitHub/GitLab after generation.' },
      { step: 'Install Docker', command: 'brew install --cask docker', description: 'Containerization platform for running databases and services locally. Essential for fullstack development workflows.' },
      { step: 'Install Postman', command: 'brew install --cask postman' },
      { step: 'Install Docker Desktop', command: 'brew install --cask docker' }
    ],
    windows: [
      { step: 'Install Node.js', command: 'Download from https://nodejs.org and run installer' },
      { step: 'Install Git', command: 'Download from https://git-scm.com and run installer' },
      { step: 'Install VS Code', command: 'Download from https://code.visualstudio.com and run installer' },
      { step: 'Install Chrome DevTools', command: 'Install React Developer Tools extension' },
      { step: 'Install Postman', command: 'Download from https://www.postman.com and run installer' },
      { step: 'Install Docker Desktop', command: 'Download from https://www.docker.com and run installer' }
    ],
    linux: [
      { step: 'Update package manager', command: 'sudo apt update && sudo apt upgrade -y' },
      { step: 'Install Node.js', command: 'curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - && sudo apt-get install -y nodejs' },
      { step: 'Install Git', command: 'sudo apt install git' },
      { step: 'Install VS Code', command: 'wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg && sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/ && sudo sh -c \'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list\' && sudo apt update && sudo apt install code' },
      { step: 'Install Docker', command: 'curl -fsSL https://get.docker.com -o get-docker.sh && sh get-docker.sh' }
    ]
  },
  mid: {
    macos: [
      { step: 'Install TypeScript', command: 'npm install -g typescript' },
      { step: 'Install Next.js CLI', command: 'npm install -g create-next-app' },
      { step: 'Install PostgreSQL', command: 'brew install postgresql' },
      { step: 'Install Redis', command: 'brew install redis' },
      { step: 'Install Kubernetes CLI', command: 'brew install kubectl' },
      { step: 'Install Terraform', command: 'brew install terraform' }
    ],
    windows: [
      { step: 'Install TypeScript', command: 'npm install -g typescript' },
      { step: 'Install Next.js CLI', command: 'npm install -g create-next-app' },
      { step: 'Install SQL Server', command: 'Download SQL Server Developer Edition' },
      { step: 'Install Redis', command: 'Download Redis for Windows' },
      { step: 'Install Azure CLI', command: 'Download from https://docs.microsoft.com/cli/azure/' }
    ],
    linux: [
      { step: 'Install TypeScript', command: 'npm install -g typescript' },
      { step: 'Install PostgreSQL', command: 'sudo apt install postgresql postgresql-contrib' },
      { step: 'Install Redis', command: 'sudo apt install redis-server' },
      { step: 'Install Kubernetes CLI', command: 'curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl" && sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl' }
    ]
  },
  senior: {
    macos: [
      { step: 'Install Minikube', command: 'brew install minikube' },
      { step: 'Install Helm', command: 'brew install helm' },
      { step: 'Install Prometheus', command: 'brew install prometheus' },
      { step: 'Install Grafana', command: 'brew install grafana' },
      { step: 'Install Apache Kafka', command: 'brew install kafka' }
    ],
    windows: [
      { step: 'Install Minikube', command: 'choco install minikube' },
      { step: 'Install Helm', command: 'choco install kubernetes-helm' },
      { step: 'Install Azure Monitor', command: 'Configure through Azure Portal' }
    ],
    linux: [
      { step: 'Install Minikube', command: 'curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64 && sudo install minikube-linux-amd64 /usr/local/bin/minikube' },
      { step: 'Install Helm', command: 'curl https://baltocdn.com/helm/signing.asc | sudo apt-key add - && sudo apt-get install apt-transport-https --yes && echo "deb https://baltocdn.com/helm/stable/debian/ all main" | sudo tee /etc/apt/sources.list.d/helm-stable-debian.list && sudo apt-get update && sudo apt-get install helm' },
      { step: 'Install Prometheus', command: 'wget https://github.com/prometheus/prometheus/releases/download/v2.40.0/prometheus-2.40.0.linux-amd64.tar.gz && tar xvfz prometheus-*.tar.gz && sudo mv prometheus-*/prometheus /usr/local/bin/' }
    ]
  }
};
