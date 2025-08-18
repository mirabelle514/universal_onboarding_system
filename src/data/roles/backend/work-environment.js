export const workEnvironment = {
  junior: {
    macos: [
      { step: 'Install Homebrew', command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', description: 'Package manager for macOS. This will prompt for your password and may take several minutes to complete. Homebrew is essential for installing development tools on macOS.' },
      { step: 'Install Node.js', command: 'brew install node', description: 'JavaScript runtime environment. This installs both Node.js and npm (Node Package Manager). Verify installation with: node --version && npm --version' },
      { step: 'Install Python', command: 'brew install python', description: 'Python programming language with pip package manager. Essential for backend development. Verify with: python3 --version && pip3 --version' },
      { step: 'Install Git', command: 'brew install git', description: 'Version control system for tracking code changes. Essential for collaborating with your team. Verify with: git --version' },
      { step: 'Install VS Code', command: 'brew install --cask visual-studio-code', description: 'Primary code editor with excellent backend development support. After installation, install recommended extensions for your backend language.' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Set up Git identity with your actual name and company email. This will be used for all your commits. Replace "Your Name" with your actual name.' },
      { step: 'Install Database Tools', command: 'brew install postgresql', description: 'PostgreSQL database server for local development. Start with: brew services start postgresql' },
      { step: 'Setup SSH Key', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'Generate SSH key for secure Git operations. Press Enter for default location, set a passphrase when prompted. Add to GitHub/GitLab after generation.' },
      { step: 'Install Docker Desktop', command: 'brew install --cask docker' },
      { step: 'Install MongoDB Compass', command: 'brew install --cask mongodb-compass' }
    ],
    windows: [
      { step: 'Install Chocolatey', command: 'Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString(\'https://community.chocolatey.org/install.ps1\'))' },
      { step: 'Install Node.js', command: 'choco install nodejs' },
      { step: 'Install Git', command: 'choco install git' },
      { step: 'Install VS Code', command: 'choco install vscode' },
      { step: 'Install Postman', command: 'choco install postman' },
      { step: 'Install Docker Desktop', command: 'choco install docker-desktop' },
      { step: 'Install SQL Server Management Studio', command: 'choco install sql-server-management-studio' }
    ],
    linux: [
      { step: 'Update package manager', command: 'sudo apt update && sudo apt upgrade -y' },
      { step: 'Install Node.js', command: 'curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - && sudo apt-get install -y nodejs' },
      { step: 'Install Git', command: 'sudo apt install git' },
      { step: 'Install VS Code', command: 'wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg && sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/ && sudo sh -c \'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list\' && sudo apt update && sudo apt install code' },
      { step: 'Install Docker', command: 'curl -fsSL https://get.docker.com -o get-docker.sh && sh get-docker.sh' },
      { step: 'Install PostgreSQL', command: 'sudo apt install postgresql postgresql-contrib' }
    ]
  },
  mid: {
    macos: [
      { step: 'Install Homebrew', command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', description: 'Package manager for macOS' },
      { step: 'Install Node.js', command: 'brew install node', description: 'JavaScript runtime with npm' },
      { step: 'Install Python', command: 'brew install python', description: 'Python with pip package manager' },
      { step: 'Install Git', command: 'brew install git', description: 'Version control system' },
      { step: 'Install VS Code', command: 'brew install --cask visual-studio-code', description: 'Code editor with extensions' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Set up Git identity' },
      { step: 'Install Database Tools', command: 'brew install postgresql', description: 'PostgreSQL for local development' },
      { step: 'Setup SSH Key', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'Generate SSH key for Git' },
      { step: 'Install Docker', command: 'brew install --cask docker', description: 'Containerization platform for microservices' },
      { step: 'Install API Testing Tools', command: 'brew install --cask postman', description: 'API development and testing' }
    ],
    windows: [
      { step: 'Install Redis', command: 'choco install redis-64' },
      { step: 'Install Kubernetes CLI', command: 'choco install kubernetes-cli' },
      { step: 'Install Helm', command: 'choco install kubernetes-helm' },
      { step: 'Install Terraform', command: 'choco install terraform' },
      { step: 'Install AWS CLI', command: 'choco install awscli' },
      { step: 'Install Azure CLI', command: 'choco install azure-cli' }
    ],
    linux: [
      { step: 'Install Redis', command: 'sudo apt install redis-server' },
      { step: 'Install Kubernetes CLI', command: 'curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl" && sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl' },
      { step: 'Install Helm', command: 'curl https://baltocdn.com/helm/signing.asc | sudo apt-key add - && sudo apt-get install apt-transport-https --yes && echo "deb https://baltocdn.com/helm/stable/debian/ all main" | sudo tee /etc/apt/sources.list.d/helm-stable-debian.list && sudo apt-get update && sudo apt-get install helm' },
      { step: 'Install Terraform', command: 'wget -O- https://apt.releases.hashicorp.com/gpg | gpg --dearmor | sudo tee /usr/share/keyrings/hashicorp-archive-keyring.gpg && echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list && sudo apt update && sudo apt install terraform' }
    ]
  },
  senior: {
    macos: [
      { step: 'Install Homebrew', command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', description: 'Package manager' },
      { step: 'Install Node.js', command: 'brew install node', description: 'JavaScript runtime' },
      { step: 'Install Python', command: 'brew install python', description: 'Python runtime' },
      { step: 'Install Git', command: 'brew install git', description: 'Version control' },
      { step: 'Install VS Code', command: 'brew install --cask visual-studio-code', description: 'Code editor' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Git identity' },
      { step: 'Install Database Tools', command: 'brew install postgresql', description: 'Database server' },
      { step: 'Setup SSH Key', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'SSH key for Git' },
      { step: 'Install Docker', command: 'brew install --cask docker', description: 'Containerization' },
      { step: 'Install API Testing Tools', command: 'brew install --cask postman', description: 'API testing' },
      { step: 'Install Kubernetes CLI', command: 'brew install kubectl', description: 'K8s management' },
      { step: 'Install Terraform', command: 'brew install terraform', description: 'Infrastructure as code' },
      { step: 'Install AWS CLI', command: 'brew install awscli', description: 'Cloud services CLI' }
    ],
    windows: [
      { step: 'Install Minikube', command: 'choco install minikube' },
      { step: 'Install Prometheus', command: 'choco install prometheus' },
      { step: 'Install Grafana', command: 'choco install grafana' },
      { step: 'Install Apache Kafka', command: 'choco install apache-kafka' }
    ],
    linux: [
      { step: 'Install Minikube', command: 'curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64 && sudo install minikube-linux-amd64 /usr/local/bin/minikube' },
      { step: 'Install Istio', command: 'curl -L https://istio.io/downloadIstio | sh - && sudo mv istio-*/bin/istioctl /usr/local/bin/' },
      { step: 'Install Prometheus', command: 'wget https://github.com/prometheus/prometheus/releases/download/v2.40.0/prometheus-2.40.0.linux-amd64.tar.gz && tar xvfz prometheus-*.tar.gz && sudo mv prometheus-*/prometheus /usr/local/bin/' },
      { step: 'Install Apache Kafka', command: 'wget https://downloads.apache.org/kafka/2.13-3.3.1/kafka_2.13-3.3.1.tgz && tar -xzf kafka_2.13-3.3.1.tgz && sudo mv kafka_2.13-3.3.1 /opt/kafka' }
    ]
  }
};
