export const essentialTools = {
  junior: {
    primary: [
      { name: 'Docker', category: 'Containerization', commands: { macos: 'docker --version', windows: 'docker --version', linux: 'docker --version' } },
      { name: 'Kubernetes', category: 'Orchestration', commands: { macos: 'kubectl version', windows: 'kubectl version', linux: 'kubectl version' } },
      { name: 'Terraform', category: 'Infrastructure as Code', commands: { macos: 'terraform version', windows: 'terraform version', linux: 'terraform version' } },
      { name: 'AWS CLI', category: 'Cloud Management', commands: { macos: 'aws --version', windows: 'aws --version', linux: 'aws --version' } }
    ],
    secondary: [
      { name: 'Git', category: 'Version Control', commands: { macos: 'git --version', windows: 'git --version', linux: 'git --version' } },
      { name: 'Jenkins', category: 'CI/CD', commands: { macos: 'jenkins --version', windows: 'jenkins --version', linux: 'jenkins --version' } },
      { name: 'Ansible', category: 'Configuration Management', commands: { macos: 'ansible --version', windows: 'ansible --version', linux: 'ansible --version' } }
    ],
    advanced: [
      { name: 'Prometheus', category: 'Monitoring', commands: { macos: 'prometheus --version', windows: 'prometheus --version', linux: 'prometheus --version' } },
      { name: 'Grafana', category: 'Visualization', commands: { macos: 'grafana-server --version', windows: 'grafana-server --version', linux: 'grafana-server --version' } }
    ]
  },
  mid: {
    primary: [
      { name: 'Helm', category: 'Package Manager', commands: { macos: 'helm version', windows: 'helm version', linux: 'helm version' } },
      { name: 'Vault', category: 'Secret Management', commands: { macos: 'vault version', windows: 'vault version', linux: 'vault version' } },
      { name: 'Packer', category: 'Image Building', commands: { macos: 'packer version', windows: 'packer version', linux: 'packer version' } },
      { name: 'Consul', category: 'Service Discovery', commands: { macos: 'consul version', windows: 'consul version', linux: 'consul version' } }
    ],
    secondary: [
      { name: 'GitLab CI', category: 'CI/CD', commands: { macos: 'gitlab-runner --version', windows: 'gitlab-runner --version', linux: 'gitlab-runner --version' } },
      { name: 'Datadog Agent', category: 'Monitoring', commands: { macos: 'datadog-agent version', windows: 'datadog-agent version', linux: 'datadog-agent version' } },
      { name: 'New Relic', category: 'APM', commands: { macos: 'newrelic version', windows: 'newrelic version', linux: 'newrelic version' } }
    ],
    advanced: [
      { name: 'Istio', category: 'Service Mesh', commands: { macos: 'istioctl version', windows: 'istioctl version', linux: 'istioctl version' } },
      { name: 'Fluentd', category: 'Log Aggregation', commands: { macos: 'fluentd --version', windows: 'fluentd --version', linux: 'fluentd --version' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Nomad', category: 'Workload Orchestration', commands: { macos: 'nomad version', windows: 'nomad version', linux: 'nomad version' } },
      { name: 'Jaeger', category: 'Distributed Tracing', commands: { macos: 'jaeger-all-in-one --version', windows: 'jaeger-all-in-one --version', linux: 'jaeger-all-in-one --version' } },
      { name: 'OpenTelemetry', category: 'Observability', commands: { macos: 'otelcol --version', windows: 'otelcol --version', linux: 'otelcol --version' } },
      { name: 'Chaos Monkey', category: 'Chaos Engineering', commands: { macos: 'chaos-monkey --help', windows: 'chaos-monkey --help', linux: 'chaos-monkey --help' } }
    ],
    secondary: [
      { name: 'Spinnaker', category: 'Continuous Delivery', commands: { macos: 'spin --version', windows: 'spin --version', linux: 'spin --version' } },
      { name: 'Falco', category: 'Runtime Security', commands: { macos: 'falco --version', windows: 'falco --version', linux: 'falco --version' } },
      { name: 'Linkerd', category: 'Service Mesh', commands: { macos: 'linkerd version', windows: 'linkerd version', linux: 'linkerd version' } }
    ],
    advanced: [
      { name: 'Argo CD', category: 'GitOps', commands: { macos: 'argocd version', windows: 'argocd version', linux: 'argocd version' } },
      { name: 'Tekton', category: 'Cloud Native CI/CD', commands: { macos: 'tkn version', windows: 'tkn version', linux: 'tkn version' } }
    ]
  }
};
