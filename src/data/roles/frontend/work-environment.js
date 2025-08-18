export const workEnvironment = {
  junior: {
    macos: [
      { step: 'Install Homebrew', command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', description: 'Package manager for macOS. This will prompt for your password and may take several minutes to complete. Homebrew is essential for installing development tools on macOS.' },
      { step: 'Install Node.js', command: 'brew install node', description: 'JavaScript runtime environment. This installs both Node.js and npm (Node Package Manager). Verify installation with: node --version && npm --version' },
      { step: 'Install Git', command: 'brew install git', description: 'Version control system for tracking code changes. Essential for collaborating with your team. Verify with: git --version' },
      { step: 'Install VS Code', command: 'brew install --cask visual-studio-code', description: 'Primary code editor with excellent JavaScript/React support. After installation, launch VS Code and install recommended extensions for React development.' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Set up Git identity with your actual name and company email. This will be used for all your commits. Replace "Your Name" with your actual name.' },
      { step: 'Install Chrome', command: 'brew install --cask google-chrome', description: 'Primary browser for development with excellent DevTools. Install React Developer Tools extension after installation.' },
      { step: 'Setup SSH Key', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'Generate SSH key for secure Git operations. Press Enter for default location, set a passphrase when prompted. Add to GitHub/GitLab after generation.' }
    ],
    windows: [
      { step: 'Install Node.js', command: 'Download from https://nodejs.org/', description: 'JavaScript runtime environment' },
      { step: 'Install Git', command: 'Download from https://git-scm.com/download/win', description: 'Version control system' },
      { step: 'Install VS Code', command: 'Download from https://code.visualstudio.com/', description: 'Code editor' },
      { step: 'Install Windows Terminal', command: 'Install from Microsoft Store', description: 'Modern terminal application' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Set up Git identity' }
    ],
    linux: [
      { step: 'Update package manager', command: 'sudo apt update && sudo apt upgrade', description: 'Update system packages' },
      { step: 'Install Node.js', command: 'curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - && sudo apt-get install -y nodejs', description: 'JavaScript runtime environment' },
      { step: 'Install Git', command: 'sudo apt install git', description: 'Version control system' },
      { step: 'Install VS Code', command: 'wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg && sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/ && sudo sh -c \'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list\' && sudo apt update && sudo apt install code', description: 'Code editor' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Set up Git identity' }
    ]
  },
  mid: {
    macos: [
      { step: 'Install Homebrew', command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', description: 'Package manager for macOS' },
      { step: 'Install Node.js', command: 'brew install node', description: 'JavaScript runtime environment with npm' },
      { step: 'Install Git', command: 'brew install git', description: 'Version control system' },
      { step: 'Install VS Code', command: 'brew install --cask visual-studio-code', description: 'Code editor with extensions' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Set up Git identity' },
      { step: 'Install Chrome', command: 'brew install --cask google-chrome', description: 'Browser with DevTools' },
      { step: 'Setup SSH Key', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'Generate SSH key for Git' },
      { step: 'Install Docker', command: 'brew install --cask docker', description: 'Containerization platform for local development' },
      { step: 'Install Yarn', command: 'brew install yarn', description: 'Alternative package manager with better dependency management' }
    ],
    windows: [
      { step: 'Install Docker Desktop', command: 'Download from https://www.docker.com/products/docker-desktop', description: 'Containerization platform' },
      { step: 'Install Yarn', command: 'npm install -g yarn', description: 'Alternative package manager' },
      { step: 'Install WSL2', command: 'wsl --install', description: 'Windows Subsystem for Linux' },
      { step: 'Install PowerShell 7', command: 'winget install Microsoft.PowerShell', description: 'Modern PowerShell' },
      { step: 'Setup SSH keys', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'Generate SSH key for Git' }
    ],
    linux: [
      { step: 'Install Docker', command: 'curl -fsSL https://get.docker.com -o get-docker.sh && sh get-docker.sh', description: 'Containerization platform' },
      { step: 'Install Yarn', command: 'curl -sS https://dl.yarnpkg.com/debian/pubkey.gpg | sudo apt-key add - && echo "deb https://dl.yarnpkg.com/debian/ stable main" | sudo tee /etc/apt/sources.list.d/yarn.list && sudo apt update && sudo apt install yarn', description: 'Alternative package manager' },
      { step: 'Install build essentials', command: 'sudo apt install build-essential', description: 'Compilation tools' },
      { step: 'Setup SSH keys', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'Generate SSH key for Git' },
      { step: 'Install Zsh', command: 'sudo apt install zsh && chsh -s $(which zsh)', description: 'Advanced shell' }
    ]
  },
  senior: {
    macos: [
      { step: 'Install Homebrew', command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"', description: 'Package manager' },
      { step: 'Install Node.js', command: 'brew install node', description: 'JavaScript runtime' },
      { step: 'Install Git', command: 'brew install git', description: 'Version control' },
      { step: 'Install VS Code', command: 'brew install --cask visual-studio-code', description: 'Code editor' },
      { step: 'Configure Git', command: 'git config --global user.name "Your Name" && git config --global user.email "your.email@company.com"', description: 'Git identity' },
      { step: 'Install Chrome', command: 'brew install --cask google-chrome', description: 'Development browser' },
      { step: 'Setup SSH Key', command: 'ssh-keygen -t ed25519 -C "your.email@company.com"', description: 'SSH key for Git' },
      { step: 'Install Docker', command: 'brew install --cask docker', description: 'Containerization' },
      { step: 'Install Yarn', command: 'brew install yarn', description: 'Package manager' },
      { step: 'Install Kubernetes CLI', command: 'brew install kubectl', description: 'K8s management' },
      { step: 'Install Terraform', command: 'brew install terraform', description: 'Infrastructure as code' },
      { step: 'Install AWS CLI', command: 'brew install awscli', description: 'Cloud services CLI' }
    ],
    windows: [
      { step: 'Install Kubernetes CLI', command: 'winget install Kubernetes.kubectl', description: 'Kubernetes command line tool' },
      { step: 'Install Terraform', command: 'winget install HashiCorp.Terraform', description: 'Infrastructure as code' },
      { step: 'Install AWS CLI', command: 'winget install Amazon.AWSCLI', description: 'Amazon Web Services CLI' },
      { step: 'Install Azure CLI', command: 'winget install Microsoft.AzureCLI', description: 'Microsoft Azure CLI' },
      { step: 'Setup Hyper-V', command: 'Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All', description: 'Virtualization platform' }
    ],
    linux: [
      { step: 'Install Kubernetes CLI', command: 'curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl" && sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl', description: 'Kubernetes command line tool' },
      { step: 'Install Terraform', command: 'wget -O- https://apt.releases.hashicorp.com/gpg | gpg --dearmor | sudo tee /usr/share/keyrings/hashicorp-archive-keyring.gpg && echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list && sudo apt update && sudo apt install terraform', description: 'Infrastructure as code' },
      { step: 'Install AWS CLI', command: 'curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip" && unzip awscliv2.zip && sudo ./aws/install', description: 'Amazon Web Services CLI' },
      { step: 'Install monitoring tools', command: 'sudo apt install htop iotop nethogs', description: 'System monitoring utilities' },
      { step: 'Setup tmux', command: 'sudo apt install tmux', description: 'Terminal multiplexer' }
    ]
  }
};
