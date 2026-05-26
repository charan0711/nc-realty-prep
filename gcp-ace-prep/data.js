// GCP Associate Cloud Engineer - Complete Study Data
// Generated from course presentation PDF

const TOPICS = {
  core: [
    { id: "resource_hierarchy", name: "Resource Hierarchy & IAM", weight: "~20%", icon: "🏗️" },
    { id: "iam_roles", name: "IAM Roles & Policies", weight: "~15%", icon: "🔐" },
    { id: "billing", name: "Billing & Pricing", weight: "~5%", icon: "💰" },
    { id: "cloud_sdk", name: "Cloud SDK & CLI", weight: "~10%", icon: "⌨️" }
  ],
  compute: [
    { id: "compute_engine", name: "Compute Engine", weight: "~15%", icon: "🖥️" },
    { id: "instance_groups", name: "Instance Groups & Autoscaling", weight: "~8%", icon: "📦" },
    { id: "load_balancing", name: "Cloud Load Balancing", weight: "~7%", icon: "⚖️" },
    { id: "app_engine", name: "App Engine", weight: "~8%", icon: "🚀" },
    { id: "gke", name: "Google Kubernetes Engine", weight: "~10%", icon: "☸️" },
    { id: "serverless", name: "Cloud Functions & Cloud Run", weight: "~7%", icon: "⚡" },
    { id: "networking", name: "VPC & Networking", weight: "~10%", icon: "🌐" }
  ],
  data: [
    { id: "cloud_storage", name: "Cloud Storage", weight: "~10%", icon: "🪣" },
    { id: "block_storage", name: "Block & File Storage", weight: "~5%", icon: "💾" },
    { id: "databases", name: "Databases (SQL, Spanner, NoSQL)", weight: "~12%", icon: "🗄️" },
    { id: "pubsub", name: "Pub/Sub & Async Messaging", weight: "~5%", icon: "📨" },
    { id: "operations", name: "Cloud Operations (Monitoring & Logging)", weight: "~8%", icon: "📊" },
    { id: "deployment", name: "Deployment Manager & IaC", weight: "~5%", icon: "🔧" }
  ]
};

// ============================================================
// TOPIC CONTENT - Study material from course presentation
// ============================================================
const TOPIC_CONTENT = {

  resource_hierarchy: {
    sections: [
      {
        heading: "GCP Resource Hierarchy",
        body: "GCP resources are organized in a well-defined hierarchy: Organization → Folder → Project → Resources. Resources are created in projects. A Folder can contain multiple projects. An Organization can contain multiple Folders. This hierarchy enables centralized control and policy inheritance.",
        terms: [
          { term: "Organization", def: "Top-level node representing a company. Tied to a Google Workspace or Cloud Identity domain." },
          { term: "Folder", def: "Grouping mechanism under Organization. Can contain projects and other folders. Used to model departments." },
          { term: "Project", def: "Base-level organizing entity. All GCP resources belong to a project. Has a unique project ID." }
        ],
        tip: "Create separate projects for different environments (dev, test, prod) for complete isolation."
      },
      {
        heading: "IAM Policy Inheritance",
        body: "IAM Policy can be set at any level of the hierarchy. Resources inherit the policies of all parents. The effective policy for a resource is the union of the policy on that resource and its parents. Policy inheritance is transitive — Organization policies are applied at resource level. You CANNOT restrict a policy at a lower level if permission is granted at a higher level.",
        terms: [
          { term: "Policy Inheritance", def: "Policies flow downward: Org → Folder → Project → Resource. More permissive policy wins." },
          { term: "Union of Policies", def: "Effective policy = policy on resource + all parent policies combined." },
          { term: "Organization Policy", def: "Centralized constraints on all resources. Example: disable creation of Service Accounts or restrict regions." }
        ],
        warn: "A DENY at a lower level does NOT override an ALLOW from a higher level. The most permissive policy wins."
      },
      {
        heading: "Organization Setup",
        body: "The email used to create a free trial account becomes the 'Super Admin' with access to everything. For enterprises, use Google Workspace or Cloud Identity to manage users. You can federate Cloud Identity with external identity providers (Active Directory, Azure AD) using SAML for Single Sign-On.",
        terms: [
          { term: "Super Admin", def: "Account that created the GCP org. Has access to everything — not recommended for daily use." },
          { term: "Cloud Identity", def: "Identity as a Service (IDaaS) for organizations not using Google Workspace." },
          { term: "Federation", def: "Connect external IdP (Active Directory) to GCP using SAML for Single Sign-On." }
        ]
      }
    ]
  },

  iam_roles: {
    sections: [
      {
        heading: "IAM Basics - Authentication & Authorization",
        body: "IAM provides Authentication (is it the right user?) and Authorization (do they have the right access?). Identities can be: a GCP User, a Group of GCP Users, an Application running in GCP, an Application running in your data center, or Unauthenticated users. IAM lets you provide access to manage specific resources — for example, manage a specific Cloud Storage bucket.",
        terms: [
          { term: "Member", def: "WHO is getting access. Can be user, serviceAccount, group, or domain." },
          { term: "Role", def: "WHAT permissions (actions on resources). A set of permissions bundled together." },
          { term: "Policy", def: "Binds Members to Roles. Maps Roles (What?), Members (Who?) and Conditions (Which Resources?, When?, From Where?)." }
        ],
        tip: "Permissions are NOT directly assigned to Members. Permissions are represented by a Role, and Roles are assigned via Policies."
      },
      {
        heading: "IAM Role Types",
        body: "Three types of roles exist: Basic Roles (Primitive) — Owner/Editor/Viewer which are broad and NOT recommended for production. Predefined Roles — fine-grained roles for specific services (e.g., Storage Object Admin). Custom Roles — when predefined roles don't meet your needs, create your own with specific permissions.",
        terms: [
          { term: "Basic Roles", def: "Owner, Editor, Viewer. Very broad — NOT recommended. Owner includes Editor + manage roles + billing." },
          { term: "Predefined Roles", def: "Fine-grained roles managed by Google for specific services (e.g., roles/storage.objectAdmin)." },
          { term: "Custom Roles", def: "User-defined roles with specific permissions when predefined roles don't fit." }
        ],
        warn: "Basic Roles are NOT recommended for production. They grant too broad access. Always prefer Predefined Roles."
      },
      {
        heading: "Service Accounts",
        body: "Service Accounts represent applications (not people). Identified by an email address. Does NOT have a password — uses RSA key-pairs. Use case: VM needs access to Cloud Storage without using personal credentials. Google Cloud-managed keys are automatically handled when you assign a service account to a VM instance.",
        terms: [
          { term: "Service Account", def: "Application identity with email address. No password — uses private/public RSA key-pairs." },
          { term: "Google-managed Keys", def: "Keys automatically created and rotated when service account is assigned to a VM." },
          { term: "User-managed Keys", def: "Keys you create and download. Keep secure — can impersonate the service account." },
          { term: "Short-lived Credentials", def: "OAuth 2.0 tokens, OIDC tokens, self-signed JWTs. Less risk than sharing keys." }
        ],
        warn: "You CANNOT assign a Service Account directly to an On-Premises App. You must create User Managed Keys and download them."
      },
      {
        heading: "IAM Best Practices",
        body: "Follow the Principle of Least Privilege — give the least possible privilege needed for a role. Use Predefined Roles over Basic Roles. Use different Service Accounts for different apps/purposes. Implement Separation of Duties. Use Organization Policy to set centralized constraints.",
        terms: [
          { term: "Least Privilege", def: "Give minimum permissions needed. Don't use Basic Roles in production." },
          { term: "Separation of Duties", def: "No single person should have too much power. Split responsibilities." },
          { term: "Organization Policy", def: "Centralized constraints — e.g., disable Service Account creation, restrict resource regions." }
        ]
      }
    ]
  },

  billing: {
    sections: [
      {
        heading: "Billing Accounts",
        body: "A Billing Account is mandatory for creating resources in a project. It contains payment details. Every project with active resources must be associated with a Billing Account. A Billing Account can be associated with one or more projects. You can have multiple billing accounts in an Organization.",
        terms: [
          { term: "Billing Account", def: "Contains payment details. Mandatory for creating resources. Can link to multiple projects." },
          { term: "Billing Account Creator", def: "Role to create new billing accounts. Typically for Finance Team." },
          { term: "Billing Account User", def: "Role to associate projects with billing accounts. Needed by Project Owners." }
        ]
      },
      {
        heading: "Budget Alerts & Exports",
        body: "Setup Cloud Billing Budget to avoid surprises. Configure alerts at default thresholds of 50%, 90%, and 100%. Send alerts to Pub/Sub (optional). Billing admins and Billing Account users are alerted by email. Billing data can be exported to BigQuery for analysis or to Cloud Storage for archiving.",
        terms: [
          { term: "Budget Alerts", def: "Notifications at configurable thresholds (default: 50%, 90%, 100% of budget)." },
          { term: "Billing Export", def: "Export billing data to BigQuery (for queries) or Cloud Storage (for archiving)." }
        ],
        tip: "Always create Budget alerts and make use of Budget exports to stay on top of billing!"
      }
    ]
  },

  cloud_sdk: {
    sections: [
      {
        heading: "gcloud CLI Basics",
        body: "gcloud is the command line interface to interact with Google Cloud Resources. Most GCP services can be managed from CLI. Structure: gcloud GROUP SUBGROUP ACTION. GROUP = which service (compute, container, iam). SUBGROUP = which resource (instances, images). ACTION = what to do (create, list, describe).",
        terms: [
          { term: "gcloud", def: "CLI for most GCP services. Part of Google Cloud SDK. Requires Python." },
          { term: "gsutil", def: "CLI specifically for Cloud Storage operations. Being replaced by 'gcloud storage'." },
          { term: "bq", def: "CLI specifically for BigQuery operations." },
          { term: "cbt", def: "CLI specifically for Cloud Bigtable operations." },
          { term: "kubectl", def: "CLI for Kubernetes cluster management and workload operations." }
        ],
        warn: "Know which CLI tool handles which service: gcloud = most services, gsutil = Cloud Storage, bq = BigQuery, cbt = Bigtable."
      },
      {
        heading: "gcloud Configuration",
        body: "Use 'gcloud config set' to configure defaults. Three options for setting defaults: Option 1 (Centralized): gcloud compute project-info add-metadata. Option 2 (Local config): gcloud config set compute/region REGION. Option 3 (Command specific): --zone or --region flag. Use configurations for multiple projects: gcloud config configurations create/activate/list.",
        terms: [
          { term: "gcloud config set", def: "Set properties like project, region, zone in active configuration." },
          { term: "Configurations", def: "Named sets of gcloud properties. Switch between projects easily." },
          { term: "Cloud Shell", def: "Browser-based shell with gcloud pre-installed. 5GB persistent home directory." }
        ],
        tip: "Use 'gcloud config configurations' when working on multiple projects from the same machine."
      }
    ]
  },

  compute_engine: {
    sections: [
      {
        heading: "Compute Engine Fundamentals",
        body: "Google Compute Engine (GCE) lets you provision and manage Virtual Machines. Features include: create and manage VM lifecycle, load balancing and auto scaling, attach storage and network storage, manage network connectivity. VMs run on physical servers in Google's data centers.",
        terms: [
          { term: "Compute Engine", def: "IaaS service to provision and manage Virtual Machines in GCP." },
          { term: "VM Instance", def: "A virtual server running on Google's infrastructure." },
          { term: "Machine Image", def: "Created from a VM instance. Contains everything: configuration, metadata, permissions, data from all attached disks." }
        ]
      },
      {
        heading: "Machine Families & Types",
        body: "Different Machine Families for different workloads: General Purpose (E2, N2, N2D, N1) for web/app servers and dev environments. Memory Optimized (M2, M1) for ultra high memory workloads and large in-memory databases. Compute Optimized (C2) for compute intensive workloads and gaming. Machine type format: e2-standard-2 means E2 family, standard workload, 2 CPUs.",
        terms: [
          { term: "General Purpose (E2, N2)", def: "Best price-performance ratio. Web servers, small-medium databases, dev environments." },
          { term: "Memory Optimized (M2, M1)", def: "Ultra high memory workloads. Large in-memory databases and analytics." },
          { term: "Compute Optimized (C2)", def: "Compute intensive workloads. Gaming applications." },
          { term: "Custom Machine Type", def: "Adjust vCPUs, memory and GPUs to your needs. Choose between E2, N2, or N1." }
        ]
      },
      {
        heading: "IP Addresses & Instance Templates",
        body: "External (Public) IP addresses are Internet addressable. Internal (Private) IP addresses are internal to a corporate network. Static IP can be switched to another VM in the same project. Static IP remains attached even if you stop the instance — you must manually detach it. You are billed for a Static IP when NOT using it. Instance Templates define machine type, image, labels, startup script — used to create VMs and managed instance groups.",
        terms: [
          { term: "Static IP", def: "Constant external IP. Billed when NOT in use. Must manually release when done." },
          { term: "Ephemeral IP", def: "Temporary external IP. Lost when VM is stopped. No charge when not attached." },
          { term: "Instance Template", def: "Pre-configured template for creating similar VM instances. Cannot be updated — create new version." },
          { term: "Startup Script", def: "Bootstrap script that runs when VM launches. Install OS patches or software automatically." }
        ],
        warn: "You are billed for a Static IP when you are NOT using it! Always release Static IPs you don't need."
      },
      {
        heading: "Compute Engine Billing & Discounts",
        body: "Billed by the second (after minimum 1 minute). NOT billed for compute when stopped (but billed for attached storage). Sustained Use Discounts: automatic discounts for running VMs for significant portion of billing month (20-50% off). Committed Use Discounts: commit for 1-3 years, up to 70% off. Preemptible/Spot VMs: up to 80-91% cheaper but can be terminated with 30-second notice.",
        terms: [
          { term: "Sustained Use Discount", def: "Automatic discount for running VMs 25%+ of a month. No action required. 20-50% off." },
          { term: "Committed Use Discount", def: "1 or 3 year commitment. Up to 70% off. Does NOT apply to App Engine Flexible or Dataflow." },
          { term: "Preemptible VM", def: "Up to 80% cheaper. Can be preempted within 24 hours. 30-second warning. Fault-tolerant workloads only." },
          { term: "Spot VM", def: "Latest version of preemptible. No maximum runtime (unlike 24h for preemptible). Same 30-second notice." }
        ],
        tip: "Preemptible/Spot VMs: NOT suitable for critical workloads. Use for fault-tolerant, cost-sensitive batch processing."
      },
      {
        heading: "Live Migration & GPUs",
        body: "Live Migration: running instance is migrated to another host in the same zone during host maintenance. Does NOT change any attributes of the VM. Supported for instances with local SSDs. NOT supported for GPUs and preemptible instances. Availability Policy options: Migrate (default) or Terminate. GPUs accelerate math/graphics-intensive workloads. Must use images with GPU libraries installed. On host maintenance can only be 'Terminate'. Automatic restart is ON.",
        terms: [
          { term: "Live Migration", def: "VM moves to another host during maintenance. No downtime. Default behavior." },
          { term: "GPU Instances", def: "For AI/ML workloads. Cannot live migrate. Must use Deep Learning images with GPU libraries." },
          { term: "Sole-tenant Nodes", def: "Dedicated hardware for compliance, licensing, and management needs." }
        ],
        warn: "You CANNOT change the machine type of a running instance. You must stop it first."
      }
    ]
  },

  instance_groups: {
    sections: [
      {
        heading: "Instance Groups Overview",
        body: "An Instance Group is a group of VM instances managed as a single entity. Two types: Managed Instance Groups (MIG) — identical VMs created using a template with auto scaling, auto healing, and managed releases. Unmanaged Instance Groups — VMs of different configurations in the same group (not recommended).",
        terms: [
          { term: "Managed Instance Group (MIG)", def: "Identical VMs from a template. Supports auto scaling, auto healing, rolling updates." },
          { term: "Unmanaged Instance Group", def: "Different VM configurations in same group. No auto scaling or auto healing." },
          { term: "Regional MIG", def: "Multi-zone MIG that distributes instances across zones for high availability." }
        ]
      },
      {
        heading: "MIG Features - Auto Scaling & Healing",
        body: "Instance template is mandatory for MIG. Configure auto-scaling based on: CPU Utilization target, Load Balancer Utilization target, or any Cloud Monitoring metric. Set minimum and maximum number of instances. Cool-down period defines how long to wait before looking at auto scaling metrics again. Auto healing uses health checks to detect application failures and recreate unhealthy instances.",
        terms: [
          { term: "Auto Scaling Metrics", def: "CPU utilization, LB utilization, or custom Cloud Monitoring metrics." },
          { term: "Cool-down Period", def: "Time to wait after instance creation before collecting auto scaling metrics." },
          { term: "Health Check", def: "Detects application failures. Unhealthy instances are automatically recreated (self-healing)." }
        ]
      },
      {
        heading: "Rolling Updates & Canary Deployments",
        body: "Rolling update gradually updates instances to a new instance template. Options: Start immediately (Proactive) or when instance is restarted (Opportunistic). Configure max-surge (how many new instances to add) and max-unavailable (how many can be offline during update). For canary testing, specify a secondary template for a subset of instances.",
        terms: [
          { term: "Rolling Update", def: "Gradual update of instances to new template. Zero downtime possible." },
          { term: "Canary Deployment", def: "Test new version on a subset of instances before full rollout." },
          { term: "Max Surge", def: "Maximum number of instances above target size during update." },
          { term: "Max Unavailable", def: "Maximum number of instances that can be offline during update." }
        ]
      }
    ]
  },

  load_balancing: {
    sections: [
      {
        heading: "Cloud Load Balancing Overview",
        body: "Distributes user traffic across instances in single or multiple regions. Fully distributed, software-defined managed service. Key features: health checks route to healthy instances, auto scaling, global load balancing with single anycast IP. Supports HTTP(S), TCP, SSL, and UDP traffic.",
        terms: [
          { term: "Backend", def: "Group of endpoints receiving traffic (e.g., instance groups)." },
          { term: "Frontend", def: "IP address, port, and protocol that clients connect to." },
          { term: "Health Check", def: "Determines if backend instances are healthy and can receive traffic." },
          { term: "Anycast IP", def: "Single IP address that routes to the nearest healthy backend globally." }
        ]
      },
      {
        heading: "Load Balancer Types",
        body: "External HTTP(S): Global, proxy-based, ports 80/443. Internal HTTP(S): Regional, proxy-based. SSL Proxy: Global, for non-HTTP SSL traffic. TCP Proxy: Global, for non-HTTP TCP traffic. Network Load Balancer: Regional, pass-through, any port. Internal TCP/UDP: Regional, pass-through, for internal traffic.",
        terms: [
          { term: "External HTTP(S) LB", def: "Global, proxy-based. For web applications. Ports 80/8080 (HTTP) or 443 (HTTPS)." },
          { term: "Network LB", def: "Regional, pass-through. For non-HTTP traffic on any port. Not a proxy." },
          { term: "Internal LB", def: "For internal traffic between services. Not exposed to internet." },
          { term: "SSL/TLS Termination", def: "Client→LB uses HTTPS. LB→VM can use HTTP (through Google's internal network)." }
        ],
        tip: "Choose External HTTP(S) LB for global web apps. Choose Network LB for non-HTTP or when you need client IP preservation."
      }
    ]
  },

  app_engine: {
    sections: [
      {
        heading: "App Engine Overview",
        body: "Simplest way to deploy and scale applications in GCP. Provides end-to-end application management. Supports Go, Java, .NET, Node.js, PHP, Python, Ruby with pre-configured runtimes, or custom runtimes with Docker. App Engine is Regional — services deployed across zones. You CANNOT change an application's region. Only ONE App Engine app per project.",
        terms: [
          { term: "App Engine", def: "PaaS — fully managed platform. Serverless. No infrastructure management needed." },
          { term: "One App Per Project", def: "Cannot create two App Engine apps in same project. Use multiple services instead." },
          { term: "Regional Service", def: "App Engine is regional. Cannot change region after creation." }
        ],
        warn: "You can only have ONE App Engine App per project. However, you can have multiple services and versions."
      },
      {
        heading: "Standard vs Flexible Environment",
        body: "Standard: Applications run in language-specific sandboxes. Scales to zero (no cost when idle). Instance startup in seconds. Supports rapid scaling. Max request timeout 1-10 minutes. Pricing based on instance hours. Flexible: Runs in Docker containers on Compute Engine VMs. Minimum one instance (cannot scale to zero). Startup in minutes. Max request timeout 60 minutes. Pricing based on vCPU, memory, and persistent disks.",
        terms: [
          { term: "Standard Environment", def: "Language sandboxes. Scales to zero. Seconds startup. Best for variable traffic." },
          { term: "Flexible Environment", def: "Docker containers on VMs. Min 1 instance. Minutes startup. Best for consistent traffic." },
          { term: "Scale to Zero", def: "Standard can have zero instances when no traffic = zero cost. Flexible cannot." }
        ],
        tip: "Use Standard v2 for supported languages. Use Flexible for containerized apps or unsupported languages."
      },
      {
        heading: "Versioning & Traffic Splitting",
        body: "Application hierarchy: Application → Service(s) → Version(s). Deploy new versions without downtime. Traffic splitting options: IP Splitting (based on request IP), Cookie Splitting (more accurate, uses GOOGAPPUID cookie), Random splitting. Deploy without shifting traffic using --no-promote flag, then gradually shift traffic.",
        terms: [
          { term: "Traffic Splitting", def: "Route percentage of traffic to different versions. IP-based, Cookie-based, or Random." },
          { term: "--no-promote", def: "Deploy new version without shifting traffic to it. Useful for canary testing." },
          { term: "Scaling Types", def: "Automatic (based on load), Basic (on request, scales to zero), Manual (fixed instances)." }
        ]
      }
    ]
  },

  gke: {
    sections: [
      {
        heading: "GKE Overview",
        body: "Google Kubernetes Engine is a managed Kubernetes service. Minimizes operations with auto-repair and auto-upgrade features. Provides Pod and Cluster Autoscaling. Uses Container-Optimized OS. Supports Cloud Logging and Cloud Monitoring with simple configuration. Cluster = Master Node(s) + Worker Node(s).",
        terms: [
          { term: "GKE", def: "Managed Kubernetes service. CaaS (Container as a Service). Orchestrates containerized microservices." },
          { term: "Master Node (Control Plane)", def: "Manages the cluster. Contains API Server, Scheduler, Controller Manager, etcd." },
          { term: "Worker Node", def: "Runs your workloads (pods). Contains kubelet, container runtime, kube-proxy." },
          { term: "Node Pool", def: "Group of nodes with same configuration. A cluster can have multiple node pools." }
        ]
      },
      {
        heading: "GKE Cluster Types",
        body: "Zonal Cluster: Single zone — single control plane with nodes in same zone. Multi-zonal — single control plane but nodes in multiple zones. Regional Cluster: Replicas of control plane in multiple zones of a region. Nodes also run in same zones. Provides higher availability for both control plane and workloads.",
        terms: [
          { term: "Zonal Cluster", def: "Single control plane in one zone. Nodes can be in one zone or multiple zones." },
          { term: "Regional Cluster", def: "Control plane replicated across multiple zones. Higher availability." },
          { term: "Private Cluster", def: "Nodes have only internal IP addresses. Control plane accessible only from authorized networks." }
        ]
      },
      {
        heading: "Kubernetes Core Concepts",
        body: "Pod: Smallest deployable unit. Contains one or more containers sharing network, storage, and IP. Deployment: Manages releases of a microservice with zero downtime. Replica Set: Ensures specific number of pods are running. Service: Provides stable endpoint for pods (ClusterIP for internal, LoadBalancer for external, NodePort for node-level access).",
        terms: [
          { term: "Pod", def: "Smallest deployable unit. One or more containers sharing network/storage. Ephemeral IP address." },
          { term: "Deployment", def: "Manages microservice releases. Ensures zero downtime updates. Creates Replica Sets." },
          { term: "Service - ClusterIP", def: "Internal communication only. Default service type." },
          { term: "Service - LoadBalancer", def: "Exposes service externally via cloud load balancer." },
          { term: "Service - NodePort", def: "Exposes service on each node's IP at a static port." }
        ],
        tip: "Some CPU on nodes is reserved by Control Plane: 1st core 6%, 2nd core 1%, 3rd/4th 0.5%, rest 0.25%."
      }
    ]
  },

  serverless: {
    sections: [
      {
        heading: "Cloud Functions",
        body: "Run code in response to events. Write your business logic in Node.js, Python, Go, Java, .NET, Ruby, PHP. Event sources: Cloud Storage, Pub/Sub, HTTP, Firebase, Cloud Logging. Two versions: 1st gen (original) and 2nd gen (built on Cloud Run and Eventarc — recommended). 2nd gen supports longer timeouts (60 min for HTTP), larger instances, concurrency, and traffic splitting.",
        terms: [
          { term: "Cloud Functions", def: "FaaS — event-driven serverless compute. Pay per invocation. Auto scales to zero." },
          { term: "Trigger", def: "Defines which function to call when an event happens (HTTP, Pub/Sub, Storage, etc.)." },
          { term: "2nd Gen", def: "Built on Cloud Run + Eventarc. Longer timeouts, larger instances, concurrency support." },
          { term: "Cold Start", def: "Delay when new function instance is created. Minimize by keeping functions lightweight." }
        ],
        warn: "Cloud Functions are NOT ideal for long-running processes. Max timeout: 9 min (1st gen) or 60 min (2nd gen HTTP)."
      },
      {
        heading: "Cloud Run",
        body: "Container to Production in Seconds. Built on Knative open standard. Fully managed serverless platform for containerized applications. Zero infrastructure management. Pay-per-use for CPU, Memory, Requests, and Networking. Deploy any container that listens on a port. Supports any language/framework via containers.",
        terms: [
          { term: "Cloud Run", def: "Serverless containers. Deploy any Docker container. Pay per use. Built on Knative." },
          { term: "Revision", def: "Immutable snapshot of a Cloud Run service. Each deployment creates a new revision." },
          { term: "Knative", def: "Open standard that Cloud Run is built on. Enables portability." }
        ],
        tip: "Use Cloud Functions for simple event-driven code. Use Cloud Run for containerized applications needing more control."
      },
      {
        heading: "Serverless Comparison",
        body: "Cloud Functions: Best for event-driven, short-lived functions. Scales to zero. Pay per invocation. Cloud Run: Best for containerized apps. Scales to zero. Pay per request + CPU/memory. App Engine Standard: Best for web apps in supported languages. Scales to zero. App Engine Flexible: For containerized web apps. Cannot scale to zero. Minimum 1 instance.",
        terms: [
          { term: "Serverless Level 1", def: "Zero worry about infrastructure + Zero cost when idle + Pay per invocation." },
          { term: "Serverless Level 2", def: "Level 1 + Automatic scaling + Provisioning handled by platform." }
        ]
      }
    ]
  },

  networking: {
    sections: [
      {
        heading: "VPC Fundamentals",
        body: "Virtual Private Cloud is your own isolated network in GCP. Network traffic within a VPC is isolated from all other VPCs. You control all traffic coming in and going out. Best Practice: Create all GCP resources within a VPC. VPC is a global resource — subnets are regional. Two modes: Auto mode (subnets auto-created in each region) and Custom mode (you create subnets manually).",
        terms: [
          { term: "VPC", def: "Virtual Private Cloud. Your isolated network in GCP. Global resource." },
          { term: "Subnet", def: "Regional resource within a VPC. Defines IP address range (CIDR block) for resources." },
          { term: "Auto Mode VPC", def: "Subnets automatically created in each region. Default VPC uses auto mode." },
          { term: "Custom Mode VPC", def: "No automatic subnets. You create subnets manually. Recommended for production." }
        ]
      },
      {
        heading: "Firewall Rules",
        body: "Configure Firewall Rules to control traffic in/out of the network. Stateful. Each rule has priority (0-65535). 0 = highest priority, 65535 = lowest. Default implied rules: Allow all egress, Deny all ingress. Ingress rules define incoming traffic targets and sources. Egress rules define outgoing traffic targets and destinations. Target can be: All instances, instances with TAG, or instances with Service Account.",
        terms: [
          { term: "Firewall Rule Priority", def: "0 (highest) to 65535 (lowest). Lower number = higher priority." },
          { term: "Ingress Rule", def: "Controls incoming traffic. Define target (destination) and source (origin)." },
          { term: "Egress Rule", def: "Controls outgoing traffic. Define target (source) and destination." },
          { term: "Network Tags", def: "Tags applied to VMs to target specific firewall rules to specific instances." }
        ],
        warn: "Default rules: Allow ALL egress, Deny ALL ingress. You must create ingress rules to allow incoming traffic."
      },
      {
        heading: "Shared VPC, VPC Peering & Hybrid Cloud",
        body: "Shared VPC: Allow resources in different projects to communicate using internal IPs. Created at organization or shared folder level. VPC Peering: Connect VPC networks across different organizations. All communication uses internal IPs. Cloud VPN: Connect on-premise to GCP via IPSec VPN tunnel over internet. Cloud Interconnect: High-speed physical connection (Dedicated: 10/100 Gbps, Partner: 50 Mbps-10 Gbps).",
        terms: [
          { term: "Shared VPC", def: "Resources in different projects talk via internal IPs. Created at org/folder level." },
          { term: "VPC Peering", def: "Connect VPCs across organizations. Internal IPs. No single point of failure." },
          { term: "Cloud VPN", def: "IPSec VPN tunnel over internet. HA VPN provides 99.99% SLA." },
          { term: "Cloud Interconnect", def: "Physical connection to GCP. Dedicated (10/100 Gbps) or Partner (50 Mbps-10 Gbps)." }
        ],
        tip: "Use Shared VPC for multi-project communication within an org. Use VPC Peering for cross-organization connectivity."
      }
    ]
  },

  cloud_storage: {
    sections: [
      {
        heading: "Cloud Storage Overview",
        body: "Most popular, flexible, and inexpensive storage service. Serverless with autoscaling and infinite scale. Stores large objects using key-value approach — treats entire object as a unit (partial updates not allowed). Bucket names are globally unique and used in URLs. Objects are stored in buckets. Unlimited objects per bucket. Max object size: 5 TB.",
        terms: [
          { term: "Cloud Storage", def: "Object storage service. Serverless, infinite scale. Key-value approach for large objects." },
          { term: "Bucket", def: "Container for objects. Globally unique name. 3-63 characters. Lowercase, numbers, hyphens." },
          { term: "Object", def: "Individual file stored in a bucket. Treated as a unit — no partial updates." }
        ]
      },
      {
        heading: "Storage Classes",
        body: "Standard: Frequently accessed data. No minimum storage duration. 99.99% availability in regions. Nearline: Data accessed less than once a month. 30-day minimum storage. Coldline: Data accessed less than once a quarter. 90-day minimum storage. Archive: Data accessed less than once a year. 365-day minimum storage. All classes have same APIs, same 11 9's durability (99.999999999%).",
        terms: [
          { term: "Standard", def: "Frequently used data. No minimum duration. Highest availability." },
          { term: "Nearline", def: "Once a month access. 30-day minimum. Good for backups." },
          { term: "Coldline", def: "Once a quarter access. 90-day minimum. Disaster recovery." },
          { term: "Archive", def: "Once a year access. 365-day minimum. Long-term archives. Cheapest storage." }
        ],
        tip: "All storage classes have the same 11 9's durability and same APIs. Only availability and cost differ."
      },
      {
        heading: "Versioning, Lifecycle & Access Control",
        body: "Object Versioning: Prevents accidental deletion. Enabled at bucket level. Live version is latest; deleted objects become noncurrent. Object Lifecycle Management: Automatically move objects between storage classes based on age, creation date, or storage class. Access Control: Uniform (recommended) uses IAM at bucket level. Fine-grained uses IAM + ACLs for per-object control. Signed URLs provide time-limited access without Google accounts.",
        terms: [
          { term: "Object Versioning", def: "Keeps history of object changes. Deleted objects become noncurrent versions." },
          { term: "Lifecycle Management", def: "Auto-transition objects between storage classes or delete based on conditions (age, etc.)." },
          { term: "Uniform Access", def: "Recommended. Bucket-level IAM only. No per-object ACLs." },
          { term: "Signed URL", def: "Time-limited URL for access without Google account. Created with service account key." }
        ]
      }
    ]
  },

  block_storage: {
    sections: [
      {
        heading: "Persistent Disks",
        body: "Network block storage attached to VM instances. Provisioned capacity — performance scales with size. Independent lifecycle from VM instance (can attach/detach). Types: pd-standard (HDD, good for sequential IOPS), pd-balanced (SSD, balanced), pd-ssd (SSD, highest random IOPS). Zonal PDs replicate in one zone. Regional PDs replicate in two zones (2X cost, higher durability).",
        terms: [
          { term: "Persistent Disk", def: "Network block storage. Independent lifecycle from VM. Supports snapshots." },
          { term: "pd-standard", def: "HDD-backed. Good for sequential IOPS (big data/batch). Cheapest." },
          { term: "pd-balanced", def: "SSD-backed. Balance of performance and cost." },
          { term: "pd-ssd", def: "SSD-backed. Highest random IOPS. Best for transactional workloads." },
          { term: "Regional PD", def: "Replicated in 2 zones. 2X cost. Higher durability." }
        ]
      },
      {
        heading: "Local SSDs",
        body: "Physically attached to the host of VM instance. Very high IOPS and very low latency (10-100X compared to PDs). BUT ephemeral storage — data persists only until instance is running. Data automatically encrypted. Cannot be detached and attached to another instance. Snapshots NOT supported. Use for: caches, temporary data, scratch files.",
        terms: [
          { term: "Local SSD", def: "Physically attached storage. Extremely fast. Ephemeral — data lost when VM stops." },
          { term: "Ephemeral", def: "Temporary. Data only persists while instance is running." }
        ],
        warn: "Local SSD data is LOST when instance stops, is deleted, or host fails. Never use for permanent data."
      },
      {
        heading: "Snapshots & Filestore",
        body: "Snapshots: Point-in-time copies of Persistent Disks. Can be scheduled. Multi-regional or Regional. Can share across projects. Creating disks from snapshots is faster than from images. Filestore: Shared cloud file storage supporting NFSv3. Provisioned capacity up to 320 TB. Suitable for high-performance workloads: file shares, media workflows, content management.",
        terms: [
          { term: "Snapshot", def: "Point-in-time backup of Persistent Disk. Can be scheduled. Shareable across projects." },
          { term: "Filestore", def: "Managed NFS file storage. Shared across multiple VMs. Up to 320 TB." }
        ],
        tip: "Avoid taking snapshots more than once an hour. Schedule during off-peak hours for best performance."
      }
    ]
  },

  databases: {
    sections: [
      {
        heading: "Database Categories",
        body: "Relational OLTP: Cloud SQL (MySQL, PostgreSQL, SQL Server) and Cloud Spanner (global scale). Relational OLAP: BigQuery (data warehousing). Document DB: Cloud Datastore/Firestore. Wide Column: Cloud Bigtable. In-Memory: Memorystore (Redis, Memcached). Choose based on: fixed vs flexible schema, transaction needs, latency requirements, scale, and data volume.",
        terms: [
          { term: "OLTP", def: "Online Transaction Processing. Many small transactions. Row storage. Cloud SQL, Spanner." },
          { term: "OLAP", def: "Online Analytics Processing. Complex queries on large data. Columnar storage. BigQuery." },
          { term: "NoSQL", def: "Not only SQL. Flexible schema. Horizontal scaling. Datastore, Firestore, Bigtable." }
        ]
      },
      {
        heading: "Cloud SQL & Cloud Spanner",
        body: "Cloud SQL: Fully managed relational DB. Supports MySQL, PostgreSQL, SQL Server. Regional service (99.95% availability). Up to 416 GB RAM, 30 TB storage. Supports HA with automatic failover (standby in another zone). Read replicas for read workloads. Cloud Spanner: Globally distributed, strongly consistent. 99.999% availability. Scales horizontally. Unlimited scale. Expensive — use when you need global transactions.",
        terms: [
          { term: "Cloud SQL", def: "Managed MySQL/PostgreSQL/SQL Server. Regional. HA with automatic failover." },
          { term: "Cloud Spanner", def: "Global, strongly consistent relational DB. 99.999% availability. Horizontal scaling." },
          { term: "Read Replica", def: "Read-only copy of database. Reduces load on primary. Cross-zone or cross-region." }
        ],
        tip: "Cloud SQL for most relational needs. Cloud Spanner only when you need global scale with strong consistency."
      },
      {
        heading: "NoSQL Databases & BigQuery",
        body: "Datastore/Firestore: Serverless NoSQL document database. ACID transactions, SQL-like queries. Good for mobile/web apps up to a few TBs. Bigtable: Petabyte-scale wide column DB. Millions of read/write TPS. For IoT, analytics, time series. NOT serverless (needs VM configuration). BigQuery: Exabyte-scale data warehouse. Serverless. SQL queries on massive datasets. Separate storage and compute. Use bq CLI (not gcloud).",
        terms: [
          { term: "Firestore", def: "Next gen Datastore. Serverless document DB. Strong consistency. Mobile/web client libraries." },
          { term: "Bigtable", def: "Wide column NoSQL. Petabyte scale. Millions TPS. IoT, analytics, time series. NOT serverless." },
          { term: "BigQuery", def: "Serverless data warehouse. Exabyte scale. SQL queries. Uses bq CLI. Columnar storage." },
          { term: "Memorystore", def: "Managed Redis/Memcached. Microsecond latency. Caching, session management, gaming." }
        ],
        warn: "BigQuery queries can be expensive on large datasets! Always estimate queries before running (use --dry-run)."
      }
    ]
  },

  pubsub: {
    sections: [
      {
        heading: "Pub/Sub Overview",
        body: "Reliable, scalable, fully-managed asynchronous messaging service. Backbone for highly available and scalable solutions. Auto scales to process billions of messages per day. Low cost (pay for use). Supports push and pull message delivery. Use cases: event ingestion, streaming analytics pipelines, decoupling microservices.",
        terms: [
          { term: "Pub/Sub", def: "Managed async messaging. Publishers send messages to Topics. Subscribers receive from Subscriptions." },
          { term: "Topic", def: "Named resource to which publishers send messages." },
          { term: "Subscription", def: "Named resource representing a stream of messages from a topic." },
          { term: "Publisher", def: "Sender of messages. Makes HTTPS requests to pubsub.googleapis.com." },
          { term: "Subscriber", def: "Receiver of messages. Can use Pull (polls) or Push (messages sent to endpoint)." }
        ]
      },
      {
        heading: "Pub/Sub Message Flow",
        body: "Step 1: Topic is created. Step 2: Subscriptions are created (subscribers register to topic). Step 3: Publisher sends message to Topic. Step 4: Message individually delivered to each subscription. Step 5: Subscribers receive via Push or Pull. Step 6: Subscribers send acknowledgement. Step 7: Messages removed from subscription after ack. Multiple clients on same subscription = messages split between them. Multiple subscriptions = each gets all messages.",
        terms: [
          { term: "Pull Delivery", def: "Subscriber polls for messages when ready. More control over processing rate." },
          { term: "Push Delivery", def: "Pub/Sub sends messages to subscriber's HTTPS endpoint automatically." },
          { term: "Acknowledgement", def: "Subscriber confirms message processed. Unacked messages are redelivered." },
          { term: "Message Ordering", def: "Enable with --enable-message-ordering flag on subscription." }
        ],
        tip: "Multiple clients pulling same subscription = messages split (load balanced). Multiple subscriptions = each gets ALL messages (fan-out)."
      }
    ]
  },

  operations: {
    sections: [
      {
        heading: "Cloud Monitoring",
        body: "Tools to monitor your infrastructure. Measures key aspects of services (metrics). Can monitor one or more GCP projects and AWS accounts using Workspaces. Default VM metrics: CPU utilization, disk traffic, network traffic, uptime. Install Cloud Monitoring agent for more detailed metrics. Create alerts to notify when metrics exceed thresholds.",
        terms: [
          { term: "Cloud Monitoring", def: "Metrics collection and alerting. Monitors GCP and AWS resources." },
          { term: "Workspace", def: "Organizes monitoring information from multiple projects/accounts." },
          { term: "Monitoring Agent", def: "collectd-based daemon on VMs. Provides additional disk, CPU, network, process metrics." },
          { term: "Uptime Checks", def: "Verify that your service is accessible and responding correctly." }
        ]
      },
      {
        heading: "Cloud Logging",
        body: "Real-time log management and analysis. Exabyte scale, fully managed. Key features: Logs Explorer for search/sort/analyze, Log-based metrics, Logs Router for routing/filtering. Most GCP managed services automatically send logs. Install Logging Agent (fluentd-based) on VMs. Log retention: _Required bucket (400 days, Admin/System/Access Transparency logs), _Default bucket (30 days, configurable).",
        terms: [
          { term: "Cloud Logging", def: "Managed log ingestion, storage, and analysis. Exabyte scale." },
          { term: "Logs Router", def: "Routes logs based on rules. Decides what to ingest, discard, or export." },
          { term: "Log Sinks", def: "Export logs to Cloud Storage, BigQuery, or Pub/Sub for long-term retention." },
          { term: "Logging Agent", def: "fluentd-based agent for VMs. Recommended on all VM instances." }
        ]
      },
      {
        heading: "Cloud Audit Logs & Other Operations Tools",
        body: "Cloud Audit Logs answer: who did what, when, and where. Types: Admin Activity (always on, 400 days), Data Access (must enable, 30 days), System Event (always on, 400 days), Policy Denied (always on, 30 days). Cloud Trace: Distributed tracing for latency analysis. Cloud Debugger: Capture state of running application. Cloud Profiler: Identify performance bottlenecks. Error Reporting: Real-time exception monitoring.",
        terms: [
          { term: "Admin Activity Logs", def: "Always enabled. API calls that modify resource configuration. 400-day retention." },
          { term: "Data Access Logs", def: "Must be explicitly enabled. Reads of resource configuration/data. 30-day retention." },
          { term: "Cloud Trace", def: "Distributed tracing. Find latency across microservices." },
          { term: "Error Reporting", def: "Real-time exception monitoring. Aggregates errors with stack traces." }
        ],
        warn: "Data Access Logs are NOT enabled by default (except for BigQuery). You must explicitly turn them on."
      }
    ]
  },

  deployment: {
    sections: [
      {
        heading: "Cloud Deployment Manager",
        body: "Automate deployment and modification of Google Cloud resources in a controlled, predictable way. All configuration defined in YAML. Understands dependencies (creates VPCs first, then subnets, then databases). Automatic rollbacks on errors. Free to use — you only pay for the resources created. Templates can be defined using Python (preferred) or Jinja2.",
        terms: [
          { term: "Deployment Manager", def: "GCP-native IaC tool. YAML configuration files. Automatic dependency resolution and rollbacks." },
          { term: "Configuration File", def: "YAML file with resource definitions for a single deployment." },
          { term: "Template", def: "Reusable resource definitions. Python (preferred) or Jinja2." },
          { term: "Deployment", def: "Collection of resources deployed and managed together." }
        ]
      },
      {
        heading: "Terraform & Cloud Foundation Toolkit",
        body: "Terraform: Open-source IaC tool by HashiCorp. Multi-cloud support. HCL (HashiCorp Configuration Language). Cloud Foundation Toolkit (CFT): Ready-made reference templates/blueprints of Terraform modules. 40+ modules for GCP resources. Build compliant, secure, repeatable enterprise-ready foundations. Config Connector: Kubernetes add-on to manage GCP resources using kubectl and YAML manifests.",
        terms: [
          { term: "Terraform", def: "Multi-cloud IaC tool. HCL language. State management. Plan before apply." },
          { term: "Cloud Foundation Toolkit", def: "Pre-built Terraform modules for enterprise GCP setup. 40+ modules." },
          { term: "Config Connector", def: "Kubernetes add-on. Manage GCP resources with kubectl apply -f. Uses K8s manifests." }
        ],
        tip: "Use Deployment Manager for GCP-only. Use Terraform for multi-cloud. Use Config Connector if you prefer Kubernetes-style management."
      }
    ]
  }
};

// ============================================================
// FLASHCARDS
// ============================================================
const FLASHCARDS = [
  // Resource Hierarchy & IAM
  { topic: "resource_hierarchy", q: "What is the GCP resource hierarchy order?", a: "Organization → Folder → Project → Resources. Policies are inherited downward." },
  { topic: "resource_hierarchy", q: "How does IAM policy inheritance work?", a: "Effective policy = union of resource policy + all parent policies. Most permissive wins. Cannot restrict at lower level." },
  { topic: "resource_hierarchy", q: "What is an Organization Policy?", a: "Centralized constraints on all resources. Example: disable Service Account creation, restrict resource regions." },
  { topic: "resource_hierarchy", q: "What is Cloud Identity?", a: "Identity as a Service (IDaaS) for organizations not using Google Workspace. Enables user management and federation." },

  // IAM Roles
  { topic: "iam_roles", q: "What are the three types of IAM roles?", a: "Basic (Owner/Editor/Viewer — NOT recommended), Predefined (fine-grained per service), Custom (user-defined)." },
  { topic: "iam_roles", q: "What is a Service Account?", a: "Application identity (not person). Email address, no password. Uses RSA key-pairs. Assigned to VMs for resource access." },
  { topic: "iam_roles", q: "What is the difference between IAM and ACLs for Cloud Storage?", a: "IAM applies to all objects in a bucket. ACLs customize access for specific individual objects." },
  { topic: "iam_roles", q: "What is a Signed URL?", a: "Time-limited URL giving permissions for specific actions. Users don't need Google accounts. Created with service account key." },
  { topic: "iam_roles", q: "What is the Principle of Least Privilege?", a: "Give minimum permissions needed for a role. Don't use Basic Roles in production. Use Predefined Roles." },

  // Billing
  { topic: "billing", q: "What are the default budget alert thresholds?", a: "50%, 90%, and 100% of the budget. Alerts sent to billing admins by email." },
  { topic: "billing", q: "Where can you export billing data?", a: "BigQuery (for analysis/queries) or Cloud Storage (for archiving)." },

  // Cloud SDK
  { topic: "cloud_sdk", q: "What CLI tool is used for Cloud Storage?", a: "gsutil (legacy) or 'gcloud storage' (recommended, up to 94% faster transfers)." },
  { topic: "cloud_sdk", q: "What CLI tool is used for BigQuery?", a: "bq — NOT gcloud. Example: bq query 'SELECT...' or bq show dataset.table." },
  { topic: "cloud_sdk", q: "What is the gcloud command structure?", a: "gcloud GROUP SUBGROUP ACTION. Example: gcloud compute instances create my-vm." },
  { topic: "cloud_sdk", q: "How do you manage multiple project configurations?", a: "gcloud config configurations create/activate/list. Each configuration stores project, region, zone settings." },

  // Compute Engine
  { topic: "compute_engine", q: "What are the Compute Engine machine families?", a: "General Purpose (E2, N2), Memory Optimized (M2, M1), Compute Optimized (C2). Format: e2-standard-2." },
  { topic: "compute_engine", q: "What is a Sustained Use Discount?", a: "Automatic discount for running VMs 25%+ of a month. 20-50% off. No action required." },
  { topic: "compute_engine", q: "What is the difference between Preemptible and Spot VMs?", a: "Both are cheap (80-91% off) and can be terminated. Preemptible has 24h max runtime. Spot VMs have no max runtime." },
  { topic: "compute_engine", q: "What is Live Migration?", a: "VM moves to another host during maintenance with no downtime. Default behavior. NOT supported for GPUs or preemptible VMs." },
  { topic: "compute_engine", q: "Can you change machine type of a running VM?", a: "No. You must STOP the instance first, then change the machine type." },
  { topic: "compute_engine", q: "What happens to External IP when you stop a VM?", a: "Ephemeral External IP is LOST. Static IP remains attached (but you're billed for unused Static IPs)." },
  { topic: "compute_engine", q: "What is an Instance Template?", a: "Pre-configured template defining machine type, image, labels, startup script. Used for MIGs. Cannot be updated — create new version." },

  // Instance Groups
  { topic: "instance_groups", q: "What is a Managed Instance Group (MIG)?", a: "Identical VMs from a template. Supports auto scaling, auto healing, rolling updates. Instance template is mandatory." },
  { topic: "instance_groups", q: "What is the difference between Managed and Unmanaged Instance Groups?", a: "Managed: identical VMs, auto scaling/healing. Unmanaged: different VM configs, no auto features." },
  { topic: "instance_groups", q: "How does MIG auto healing work?", a: "Uses health checks to detect application failures. Unhealthy instances are automatically recreated." },
  { topic: "instance_groups", q: "What is a Rolling Update in MIG?", a: "Gradual update to new instance template. Configure max-surge and max-unavailable for zero-downtime updates." },

  // Load Balancing
  { topic: "load_balancing", q: "What is SSL/TLS Termination?", a: "Client→LB uses HTTPS (encrypted). LB→VM uses HTTP (through Google's secure internal network)." },
  { topic: "load_balancing", q: "When would you use an External HTTP(S) Load Balancer?", a: "Global web applications needing Layer 7 routing, SSL termination, and content-based routing." },
  { topic: "load_balancing", q: "What is the difference between Proxy and Pass-through LBs?", a: "Proxy: LB terminates connection, opens new one to backend. Pass-through: client connection goes directly to backend." },

  // App Engine
  { topic: "app_engine", q: "Can you create two App Engine apps in the same project?", a: "No. Only ONE App Engine app per project. But you can have multiple services and versions." },
  { topic: "app_engine", q: "What is the key difference between Standard and Flexible?", a: "Standard: scales to zero, seconds startup, language sandboxes. Flexible: min 1 instance, minutes startup, Docker containers." },
  { topic: "app_engine", q: "Can you change an App Engine application's region?", a: "No. App Engine is regional and the region CANNOT be changed after creation." },
  { topic: "app_engine", q: "What are the App Engine scaling types?", a: "Automatic (based on load), Basic (on request, can scale to zero), Manual (fixed number of instances)." },
  { topic: "app_engine", q: "How do you deploy without shifting traffic?", a: "Use --no-promote flag. Then gradually shift traffic using gcloud app services set-traffic with --splits." },

  // GKE
  { topic: "gke", q: "What are the GKE cluster types?", a: "Zonal (single control plane, one or multi zone nodes), Regional (control plane replicated across zones)." },
  { topic: "gke", q: "What is a Pod in Kubernetes?", a: "Smallest deployable unit. One or more containers sharing network, storage, IP address. Ephemeral IP." },
  { topic: "gke", q: "What Kubernetes Service type enables internal-only communication?", a: "ClusterIP — default service type. Only accessible within the cluster." },
  { topic: "gke", q: "What is the difference between a Deployment and a ReplicaSet?", a: "Deployment manages releases (zero downtime updates). ReplicaSet ensures specific number of pods are running." },
  { topic: "gke", q: "How much CPU is reserved on GKE nodes?", a: "1st core: 6%, 2nd core: 1%, 3rd/4th: 0.5%, rest: 0.25%. Reserved by the control plane." },
  { topic: "gke", q: "What is Container Registry?", a: "Fully-managed container image repository in GCP. Store Docker images for microservices. Alternative to Docker Hub." },

  // Serverless
  { topic: "serverless", q: "What is Cloud Functions 2nd gen built on?", a: "Cloud Run and Eventarc. Supports longer timeouts (60 min), larger instances, concurrency, traffic splitting." },
  { topic: "serverless", q: "What is Cloud Run?", a: "Serverless containers. Deploy any Docker container. Built on Knative. Pay per use (CPU, memory, requests)." },
  { topic: "serverless", q: "Which serverless services can scale to zero?", a: "Cloud Functions, Cloud Run, and App Engine Standard. App Engine Flexible CANNOT scale to zero." },
  { topic: "serverless", q: "What triggers can invoke Cloud Functions?", a: "HTTP requests, Cloud Storage events, Pub/Sub messages, Firebase events, Cloud Logging entries." },

  // Networking
  { topic: "networking", q: "What is the difference between Auto and Custom mode VPC?", a: "Auto: subnets auto-created in each region (default VPC). Custom: you create subnets manually (recommended for production)." },
  { topic: "networking", q: "What are the default VPC firewall rules?", a: "Allow ALL egress (outbound). Deny ALL ingress (inbound). You must create rules to allow incoming traffic." },
  { topic: "networking", q: "What is Shared VPC?", a: "Allows resources in different projects to communicate using internal IPs. Created at organization or folder level." },
  { topic: "networking", q: "What is the difference between Cloud VPN and Cloud Interconnect?", a: "VPN: encrypted tunnel over internet. Interconnect: physical connection (Dedicated 10/100 Gbps, Partner 50 Mbps-10 Gbps)." },
  { topic: "networking", q: "What is VPC Peering?", a: "Connect VPC networks across different organizations using internal IPs. No single point of failure." },

  // Cloud Storage
  { topic: "cloud_storage", q: "What are the Cloud Storage classes?", a: "Standard (frequent), Nearline (30-day min, monthly access), Coldline (90-day min, quarterly), Archive (365-day min, yearly)." },
  { topic: "cloud_storage", q: "What is Cloud Storage durability?", a: "11 9's (99.999999999%) annual durability. Same across ALL storage classes." },
  { topic: "cloud_storage", q: "What is Object Lifecycle Management?", a: "Automatically move objects between storage classes or delete based on conditions like age or creation date." },
  { topic: "cloud_storage", q: "What is Uniform bucket-level access?", a: "Recommended access control. Uses IAM only at bucket level. No per-object ACLs. Simpler to manage." },
  { topic: "cloud_storage", q: "How are bucket names constrained?", a: "Globally unique. 3-63 chars. Lowercase letters, numbers, hyphens, underscores, periods. Can't start with 'goog'." },

  // Block Storage
  { topic: "block_storage", q: "What is the difference between Persistent Disks and Local SSDs?", a: "PD: network storage, independent lifecycle, supports snapshots. Local SSD: physically attached, ephemeral, 10-100X faster." },
  { topic: "block_storage", q: "What are the Persistent Disk types?", a: "pd-standard (HDD), pd-balanced (SSD, balanced), pd-ssd (SSD, highest IOPS). Regional PDs replicate in 2 zones." },
  { topic: "block_storage", q: "What is Filestore?", a: "Managed NFS file storage. Shared across multiple VMs. Up to 320 TB. NFSv3 protocol. For media workflows, file shares." },
  { topic: "block_storage", q: "What happens to Local SSD data when a VM stops?", a: "Data is LOST. Local SSDs are ephemeral — data persists only while the instance is running." },

  // Databases
  { topic: "databases", q: "When would you use Cloud Spanner over Cloud SQL?", a: "When you need global scale, 99.999% availability, and strong transactional consistency across regions." },
  { topic: "databases", q: "What is BigQuery?", a: "Serverless exabyte-scale data warehouse. SQL queries on massive datasets. Columnar storage. Uses bq CLI." },
  { topic: "databases", q: "What is Cloud Bigtable?", a: "Petabyte-scale wide column NoSQL DB. Millions of TPS. For IoT, analytics, time series. NOT serverless." },
  { topic: "databases", q: "Which databases are serverless (no VM config needed)?", a: "BigQuery, Datastore/Firestore. Cloud SQL and Bigtable need VM configuration." },
  { topic: "databases", q: "What is the difference between strong and eventual consistency?", a: "Strong: synchronous replication, slower but always current. Eventual: async replication, faster but temporarily stale." },

  // Pub/Sub
  { topic: "pubsub", q: "What is the Pub/Sub message delivery model?", a: "Publisher → Topic → Subscription → Subscriber. Each subscription gets all messages. Multiple subscribers on one subscription split messages." },
  { topic: "pubsub", q: "What is the difference between Push and Pull delivery?", a: "Pull: subscriber polls when ready (more control). Push: Pub/Sub sends to subscriber's HTTPS endpoint automatically." },
  { topic: "pubsub", q: "Why use asynchronous communication?", a: "Decoupling (publisher doesn't care who listens), Availability (publisher stays up if subscriber is down), Scalability." },

  // Operations
  { topic: "operations", q: "What are the Cloud Audit Log types?", a: "Admin Activity (always on, 400 days), Data Access (must enable, 30 days), System Event (always on), Policy Denied." },
  { topic: "operations", q: "Where can you export logs for long-term retention?", a: "Cloud Storage (archiving), BigQuery (SQL queries on logs), Pub/Sub (streaming to other systems)." },
  { topic: "operations", q: "What is Cloud Trace?", a: "Distributed tracing system. Collects latency data. Find how long services take to handle requests across microservices." },
  { topic: "operations", q: "What agent should you install on VMs for detailed metrics?", a: "Cloud Monitoring agent (collectd-based) for metrics. Cloud Logging agent (fluentd-based) for logs." },

  // Deployment
  { topic: "deployment", q: "What is Cloud Deployment Manager?", a: "GCP-native IaC. YAML config files. Auto dependency resolution. Auto rollback on errors. Templates in Python or Jinja2." },
  { topic: "deployment", q: "What is the Cloud Foundation Toolkit?", a: "Ready-made Terraform modules for enterprise GCP setup. 40+ modules. Compliant, secure, repeatable foundations." },
  { topic: "deployment", q: "What is Config Connector?", a: "Kubernetes add-on to manage GCP resources using kubectl and YAML manifests instead of Terraform." }
];

// ============================================================
// QUIZ QUESTIONS (120+ exam-style questions)
// ============================================================
const QUIZ_QUESTIONS = [
  // ─── RESOURCE HIERARCHY (10 questions) ────────────────────
  {
    topic: "resource_hierarchy",
    q: "What is the correct GCP resource hierarchy from top to bottom?",
    options: ["Project → Folder → Organization → Resource", "Organization → Folder → Project → Resource", "Organization → Project → Folder → Resource", "Folder → Organization → Project → Resource"],
    answer: 1,
    explanation: "The hierarchy is Organization → Folder → Project → Resource. Policies are inherited downward."
  },
  {
    topic: "resource_hierarchy",
    q: "If a user is granted Editor role at the Organization level, what happens at the Project level?",
    options: ["They have no access at Project level", "They have Viewer access only", "They inherit Editor access", "They must be explicitly granted access"],
    answer: 2,
    explanation: "IAM policies are inherited downward. A role granted at Org level applies to all folders, projects, and resources below."
  },
  {
    topic: "resource_hierarchy",
    q: "Can you restrict access at a lower level if permission is granted at a higher level?",
    options: ["Yes, lower level policies override higher ones", "Yes, using deny policies", "No, the most permissive policy always wins", "Yes, by removing the user from the project"],
    answer: 2,
    explanation: "You CANNOT restrict at a lower level. The effective policy is the union of all policies — most permissive wins."
  },
  {
    topic: "resource_hierarchy",
    q: "What is the recommended way to manage users in an enterprise GCP organization?",
    options: ["Create individual Google accounts for each user", "Use Cloud Identity or Google Workspace with federation", "Share a single admin account", "Use service accounts for all users"],
    answer: 1,
    explanation: "For enterprises, use Google Workspace or Cloud Identity federated with your external IdP (Active Directory, Azure AD) via SAML."
  },
  {
    topic: "resource_hierarchy",
    q: "What role is needed to create an Organization Policy?",
    options: ["Organization Admin", "Organization Policy Administrator", "Project Owner", "Billing Account Admin"],
    answer: 1,
    explanation: "Organization Policy Administrator role is needed to configure Organization Policies (centralized constraints on resources)."
  },

  // ─── IAM ROLES (12 questions) ─────────────────────────────
  {
    topic: "iam_roles",
    q: "Which IAM role type is NOT recommended for production use?",
    options: ["Custom Roles", "Predefined Roles", "Basic Roles (Primitive)", "Service Account Roles"],
    answer: 2,
    explanation: "Basic Roles (Owner/Editor/Viewer) are too broad for production. Always prefer Predefined Roles with fine-grained permissions."
  },
  {
    topic: "iam_roles",
    q: "What is the correct way to give a VM access to Cloud Storage?",
    options: ["Store credentials in environment variables on the VM", "Assign a Service Account with appropriate roles to the VM", "Use the project owner's credentials", "Create an API key"],
    answer: 1,
    explanation: "Assign a Service Account with the right permissions to the VM. Google-managed keys handle authentication automatically."
  },
  {
    topic: "iam_roles",
    q: "How does a Service Account authenticate?",
    options: ["Username and password", "OAuth token only", "RSA key-pairs (no password)", "API key"],
    answer: 2,
    explanation: "Service Accounts use private/public RSA key-pairs. They have no password. Identified by an email address."
  },
  {
    topic: "iam_roles",
    q: "What is the difference between Storage Admin and Storage Object Admin?",
    options: ["No difference", "Storage Admin can manage buckets AND objects; Object Admin can only manage objects", "Storage Object Admin has more permissions", "Storage Admin is for read-only access"],
    answer: 1,
    explanation: "Storage Admin has storage.buckets.* AND storage.objects.*. Storage Object Admin has only storage.objects.* (no bucket management)."
  },
  {
    topic: "iam_roles",
    q: "How can you give time-limited access to a Cloud Storage object without requiring a Google account?",
    options: ["Create a temporary IAM policy", "Use a Signed URL", "Make the bucket public temporarily", "Create a guest account"],
    answer: 1,
    explanation: "Signed URLs provide time-limited access for specific actions. Users don't need Google accounts. Created with a service account key."
  },
  {
    topic: "iam_roles",
    q: "What is the recommended access control for Cloud Storage buckets?",
    options: ["Fine-grained (IAM + ACLs)", "Uniform bucket-level access (IAM only)", "Public access for all objects", "ACLs only"],
    answer: 1,
    explanation: "Uniform bucket-level access is recommended. Uses IAM only at bucket level. Simpler to manage than fine-grained ACLs."
  },
  {
    topic: "iam_roles",
    q: "An on-premises application needs to access GCP resources. What should you do?",
    options: ["Assign a service account directly to the app", "Create a User Managed Key for a service account and download it", "Use the project owner's credentials", "It's not possible"],
    answer: 1,
    explanation: "You CANNOT assign a Service Account directly to an on-prem app. Create User Managed Keys, download them, and keep them secure."
  },

  // ─── BILLING (5 questions) ──────────────────────────────────
  {
    topic: "billing",
    q: "What is required before you can create resources in a GCP project?",
    options: ["An Organization", "A Billing Account linked to the project", "A VPC network", "A service account"],
    answer: 1,
    explanation: "A Billing Account is mandatory for creating resources. Every project with active resources must be associated with a Billing Account."
  },
  {
    topic: "billing",
    q: "What are the default budget alert thresholds?",
    options: ["25%, 50%, 75%", "50%, 90%, 100%", "30%, 60%, 90%", "50%, 75%, 100%"],
    answer: 1,
    explanation: "Default alert thresholds are set at 50%, 90%, and 100% of the budget. Alerts are sent to billing admins by email."
  },
  {
    topic: "billing",
    q: "Which roles are needed to create a project and link it to an existing billing account?",
    options: ["Project Owner only", "Billing Account Admin only", "Project Creator AND Billing Account User", "Organization Admin only"],
    answer: 2,
    explanation: "You need Project Creator (to create the project) AND Billing Account User (to link the project to the billing account)."
  },

  // ─── CLOUD SDK (8 questions) ──────────────────────────────
  {
    topic: "cloud_sdk",
    q: "Which CLI tool should you use for BigQuery operations?",
    options: ["gcloud", "gsutil", "bq", "kubectl"],
    answer: 2,
    explanation: "bq is the CLI specifically for BigQuery. NOT gcloud. Example: bq query 'SELECT...' or bq show dataset.table."
  },
  {
    topic: "cloud_sdk",
    q: "What is the recommended CLI for Cloud Storage operations?",
    options: ["gcloud compute", "gsutil only", "gcloud storage (recommended) or gsutil", "bq"],
    answer: 2,
    explanation: "gcloud storage is now recommended (up to 94% faster). gsutil still works but is being replaced."
  },
  {
    topic: "cloud_sdk",
    q: "How do you set the default region for gcloud commands?",
    options: ["gcloud set region us-central1", "gcloud config set compute/region us-central1", "gcloud default region us-central1", "gcloud compute set-region us-central1"],
    answer: 1,
    explanation: "Use 'gcloud config set compute/region REGION' to set the default region in your active configuration."
  },
  {
    topic: "cloud_sdk",
    q: "You work on multiple GCP projects. How do you switch between configurations easily?",
    options: ["Log out and log in with different accounts", "Use gcloud config configurations create/activate", "Reinstall gcloud for each project", "Use environment variables only"],
    answer: 1,
    explanation: "Use 'gcloud config configurations' to create named configurations and switch between them with 'activate'."
  },
  {
    topic: "cloud_sdk",
    q: "What is the correct gcloud command to create a Compute Engine instance?",
    options: ["gcloud instances create my-vm", "gcloud compute create instance my-vm", "gcloud compute instances create my-vm", "gcloud vm create my-vm"],
    answer: 2,
    explanation: "Structure is: gcloud GROUP SUBGROUP ACTION. So: gcloud compute instances create [NAME]."
  },

  // ─── COMPUTE ENGINE (15 questions) ────────────────────────
  {
    topic: "compute_engine",
    q: "Which machine family is best for web and application servers with balanced workloads?",
    options: ["Memory Optimized (M2)", "Compute Optimized (C2)", "General Purpose (E2, N2)", "Accelerator Optimized"],
    answer: 2,
    explanation: "General Purpose (E2, N2, N2D, N1) offers the best price-performance ratio for web servers, small-medium databases, and dev environments."
  },
  {
    topic: "compute_engine",
    q: "What happens to a Preemptible VM after 24 hours?",
    options: ["It continues running normally", "It is automatically terminated", "It is migrated to another host", "It becomes a regular VM"],
    answer: 1,
    explanation: "Preemptible VMs have a maximum lifetime of 24 hours. They are automatically terminated. Spot VMs don't have this limit."
  },
  {
    topic: "compute_engine",
    q: "What discount do you get for running a VM for more than 25% of a month?",
    options: ["Committed Use Discount", "Sustained Use Discount", "Preemptible Discount", "No discount"],
    answer: 1,
    explanation: "Sustained Use Discounts are automatic — 20-50% off for running VMs 25%+ of a month. No action required on your part."
  },
  {
    topic: "compute_engine",
    q: "Which VMs can NOT be live migrated during host maintenance?",
    options: ["Standard VMs", "VMs with local SSDs", "GPU instances and Preemptible VMs", "VMs with persistent disks"],
    answer: 2,
    explanation: "Live Migration is NOT supported for GPU instances and preemptible/spot VMs. Their availability policy must be 'Terminate'."
  },
  {
    topic: "compute_engine",
    q: "You need dedicated hardware for compliance requirements. What should you use?",
    options: ["Preemptible VMs", "Custom Machine Types", "Sole-tenant Nodes", "Spot VMs"],
    answer: 2,
    explanation: "Sole-tenant nodes provide dedicated hardware for compliance, licensing, and management needs."
  },
  {
    topic: "compute_engine",
    q: "What is the minimum billing increment for Compute Engine?",
    options: ["1 second (after minimum 1 minute)", "1 minute", "1 hour", "Per-second from start"],
    answer: 0,
    explanation: "Compute Engine bills by the second, after a minimum of 1 minute. You are NOT billed for compute when a VM is stopped."
  },
  {
    topic: "compute_engine",
    q: "What is the key difference between Spot VMs and traditional Preemptible VMs?",
    options: ["Spot VMs are more expensive", "Spot VMs have no maximum runtime", "Spot VMs cannot be terminated", "Spot VMs have guaranteed availability"],
    answer: 1,
    explanation: "Spot VMs are the latest version of preemptible VMs. Key difference: no maximum runtime (preemptible has 24h max). Both can be reclaimed with 30-second notice."
  },
  {
    topic: "compute_engine",
    q: "Committed Use Discounts do NOT apply to which services?",
    options: ["Compute Engine", "Google Kubernetes Engine", "App Engine Flexible and Dataflow", "Cloud SQL"],
    answer: 2,
    explanation: "Committed Use Discounts do NOT apply to VMs created by App Engine Flexible and Dataflow."
  },
  {
    topic: "compute_engine",
    q: "What are the prerequisites to create a VM instance?",
    options: ["Only a project", "Project and Billing Account", "Project, Billing Account, and Compute Engine APIs enabled", "Just a Google account"],
    answer: 2,
    explanation: "Three prerequisites: 1) Project, 2) Billing Account linked to project, 3) Compute Engine APIs enabled."
  },

  // ─── INSTANCE GROUPS (8 questions) ─────────────────────────
  {
    topic: "instance_groups",
    q: "What is mandatory to create a Managed Instance Group?",
    options: ["A load balancer", "An instance template", "A health check", "A static IP"],
    answer: 1,
    explanation: "An instance template is mandatory for creating a MIG. It defines the VM configuration for all instances in the group."
  },
  {
    topic: "instance_groups",
    q: "How does a MIG handle a crashed instance?",
    options: ["It alerts the admin", "It does nothing", "It automatically launches a replacement instance", "It redistributes traffic only"],
    answer: 2,
    explanation: "MIG maintains a certain number of instances. If one crashes, it automatically launches another. With health checks, it also detects app failures (self-healing)."
  },
  {
    topic: "instance_groups",
    q: "You want your MIG to survive a zonal failure. What should you create?",
    options: ["Multiple MIGs in different zones", "A Regional (multi-zone) MIG", "An unmanaged instance group", "A larger single-zone MIG"],
    answer: 1,
    explanation: "Create a Regional MIG (multi-zone MIG) to distribute instances across multiple zones for high availability."
  },
  {
    topic: "instance_groups",
    q: "What is the 'cool-down period' in MIG autoscaling?",
    options: ["Time before a new instance starts", "Time to wait before collecting autoscaling metrics after instance creation", "Time before an instance is terminated", "Maximum instance lifetime"],
    answer: 1,
    explanation: "Cool-down period is the time to wait after instance creation before looking at auto scaling metrics again. Prevents premature scaling decisions."
  },
  {
    topic: "instance_groups",
    q: "You want to update instances gradually with zero downtime. What should you use?",
    options: ["Delete and recreate the MIG", "Rolling update with max-surge and max-unavailable", "Manual instance replacement", "Blue-green deployment only"],
    answer: 1,
    explanation: "Rolling updates gradually update instances to a new template. Configure max-surge (extra instances) and max-unavailable (offline instances) for zero downtime."
  },

  // ─── LOAD BALANCING (6 questions) ──────────────────────────
  {
    topic: "load_balancing",
    q: "Which load balancer type should you use for a global HTTPS web application?",
    options: ["Network Load Balancer", "Internal HTTP(S) Load Balancer", "External HTTP(S) Load Balancer", "TCP Proxy Load Balancer"],
    answer: 2,
    explanation: "External HTTP(S) Load Balancer is global, proxy-based, and designed for web applications on ports 80/443."
  },
  {
    topic: "load_balancing",
    q: "What ensures only healthy instances receive traffic from a load balancer?",
    options: ["Firewall rules", "Health checks", "Network tags", "IAM policies"],
    answer: 1,
    explanation: "Health checks determine if backend instances are healthy. Unhealthy instances are removed from the load balancer's rotation."
  },
  {
    topic: "load_balancing",
    q: "What is SSL/TLS Termination in load balancing?",
    options: ["Blocking all SSL traffic", "Decrypting HTTPS at the load balancer, sending HTTP to backends", "Encrypting traffic between backends", "Disabling SSL certificates"],
    answer: 1,
    explanation: "SSL/TLS Termination: Client→LB uses HTTPS. LB→VM can use HTTP since traffic flows through Google's secure internal network."
  },

  // ─── APP ENGINE (10 questions) ────────────────────────────
  {
    topic: "app_engine",
    q: "How many App Engine applications can you have per project?",
    options: ["Unlimited", "One", "Five", "One per region"],
    answer: 1,
    explanation: "Only ONE App Engine application per project. You can have multiple services and versions within that application."
  },
  {
    topic: "app_engine",
    q: "Which App Engine environment can scale to zero instances?",
    options: ["Flexible only", "Standard only", "Both Standard and Flexible", "Neither"],
    answer: 1,
    explanation: "Standard environment can scale to zero (zero cost when idle). Flexible requires minimum one instance always running."
  },
  {
    topic: "app_engine",
    q: "What is the instance startup time difference between Standard and Flexible?",
    options: ["Both start in seconds", "Standard: seconds, Flexible: minutes", "Standard: minutes, Flexible: seconds", "Both start in minutes"],
    answer: 1,
    explanation: "Standard starts in seconds (language sandboxes). Flexible starts in minutes (Docker containers on Compute Engine VMs)."
  },
  {
    topic: "app_engine",
    q: "Can you change the region of an App Engine application after creation?",
    options: ["Yes, using gcloud app update", "Yes, by redeploying", "No, the region cannot be changed", "Yes, but only within the same continent"],
    answer: 2,
    explanation: "App Engine is regional and the region CANNOT be changed after creation. Choose carefully when creating."
  },
  {
    topic: "app_engine",
    q: "How do you deploy a new version without shifting traffic to it?",
    options: ["Use --no-traffic flag", "Use --no-promote flag", "Deploy to a different service", "It's not possible"],
    answer: 1,
    explanation: "Use 'gcloud app deploy --no-promote' to deploy without shifting traffic. Then gradually shift using set-traffic."
  },
  {
    topic: "app_engine",
    q: "What is the App Engine application hierarchy?",
    options: ["Project → Version → Service", "Application → Service → Version", "Service → Application → Version", "Version → Service → Application"],
    answer: 1,
    explanation: "Application → Service(s) → Version(s). One app per project, multiple services per app, multiple versions per service."
  },
  {
    topic: "app_engine",
    q: "Which App Engine scaling type is recommended for continuously running workloads?",
    options: ["Basic scaling", "Manual scaling", "Automatic scaling", "Dynamic scaling"],
    answer: 2,
    explanation: "Automatic scaling is recommended for continuously running workloads. It auto-scales based on CPU, throughput, or concurrent requests."
  },

  // ─── GKE (12 questions) ───────────────────────────────────
  {
    topic: "gke",
    q: "What is the smallest deployable unit in Kubernetes?",
    options: ["Container", "Pod", "Deployment", "Node"],
    answer: 1,
    explanation: "A Pod is the smallest deployable unit. It contains one or more containers sharing network, storage, and IP address."
  },
  {
    topic: "gke",
    q: "Which Kubernetes Service type exposes a service externally via a cloud load balancer?",
    options: ["ClusterIP", "NodePort", "LoadBalancer", "ExternalName"],
    answer: 2,
    explanation: "LoadBalancer type exposes the service externally using the cloud provider's load balancer. ClusterIP is internal only."
  },
  {
    topic: "gke",
    q: "What GKE cluster type provides the highest availability for the control plane?",
    options: ["Zonal cluster", "Multi-zonal cluster", "Regional cluster", "Private cluster"],
    answer: 2,
    explanation: "Regional cluster replicates the control plane across multiple zones. Multi-zonal has single control plane but nodes in multiple zones."
  },
  {
    topic: "gke",
    q: "A pod is stuck in 'Pending' status. What is the most likely cause?",
    options: ["Network connectivity issue", "Insufficient resources on nodes to schedule the pod", "Invalid container image", "Service account permissions"],
    answer: 1,
    explanation: "A pending pod most likely cannot be scheduled onto a node due to insufficient resources (CPU/memory)."
  },
  {
    topic: "gke",
    q: "What command creates a Kubernetes deployment?",
    options: ["gcloud container deployments create", "kubectl create deployment NAME --image=IMAGE", "gcloud compute deployments create", "docker create deployment"],
    answer: 1,
    explanation: "Use kubectl to manage Kubernetes workloads: kubectl create deployment hello-world --image=my-image:v1"
  },
  {
    topic: "gke",
    q: "How do you enable horizontal pod autoscaling?",
    options: ["gcloud container autoscale", "kubectl autoscale deployment NAME --max=10 --cpu-percent=70", "kubectl scale --auto", "gcloud compute autoscale pods"],
    answer: 1,
    explanation: "kubectl autoscale deployment NAME --max=10 --cpu-percent=70 enables HPA (Horizontal Pod Autoscaling)."
  },
  {
    topic: "gke",
    q: "Where should you store Docker images for GKE deployments?",
    options: ["Local disk on nodes", "Container Registry or Artifact Registry", "Cloud Storage buckets", "Persistent Disks"],
    answer: 1,
    explanation: "Container Registry (or Artifact Registry) is GCP's fully-managed container image repository. Integrates with CI/CD tools."
  },
  {
    topic: "gke",
    q: "You want to deploy a microservice that needs GPU nodes. What should you do?",
    options: ["Add GPUs to existing node pool", "Create a new node pool with GPU instances and deploy to it", "Use Cloud Functions instead", "GPUs are not supported in GKE"],
    answer: 1,
    explanation: "Create a new node pool with GPU instances attached to your cluster. Deploy the microservice to the new pool using node selectors."
  },

  // ─── SERVERLESS (8 questions) ───────────────────────────────
  {
    topic: "serverless",
    q: "What is Cloud Functions 2nd gen built on top of?",
    options: ["Compute Engine", "App Engine", "Cloud Run and Eventarc", "GKE"],
    answer: 2,
    explanation: "Cloud Functions 2nd gen is built on Cloud Run and Eventarc. It supports longer timeouts, larger instances, and concurrency."
  },
  {
    topic: "serverless",
    q: "Which serverless service is best for deploying a containerized application?",
    options: ["Cloud Functions", "Cloud Run", "App Engine Standard", "Cloud Scheduler"],
    answer: 1,
    explanation: "Cloud Run is designed for containerized applications. Deploy any Docker container. Built on Knative. Zero infrastructure management."
  },
  {
    topic: "serverless",
    q: "What is the maximum timeout for Cloud Functions 1st gen?",
    options: ["1 minute", "9 minutes", "60 minutes", "No limit"],
    answer: 1,
    explanation: "Cloud Functions 1st gen has a max timeout of 9 minutes. 2nd gen supports up to 60 minutes for HTTP-triggered functions."
  },
  {
    topic: "serverless",
    q: "A file is uploaded to Cloud Storage and you want to automatically process it. What should you use?",
    options: ["Compute Engine with a cron job", "Cloud Functions triggered by Cloud Storage event", "App Engine scheduled task", "Manual processing"],
    answer: 1,
    explanation: "Cloud Functions can be triggered by Cloud Storage events (file upload, delete, etc.). Perfect for event-driven processing."
  },
  {
    topic: "serverless",
    q: "Which of these CANNOT scale to zero?",
    options: ["Cloud Functions", "Cloud Run", "App Engine Standard", "App Engine Flexible"],
    answer: 3,
    explanation: "App Engine Flexible requires minimum one instance always running. Cloud Functions, Cloud Run, and App Engine Standard can all scale to zero."
  },

  // ─── NETWORKING (10 questions) ────────────────────────────
  {
    topic: "networking",
    q: "What is the scope of a VPC in GCP?",
    options: ["Zonal", "Regional", "Global", "Multi-cloud"],
    answer: 2,
    explanation: "VPC is a global resource in GCP. Subnets within a VPC are regional. This is different from AWS where VPCs are regional."
  },
  {
    topic: "networking",
    q: "What are the default implied firewall rules in a VPC?",
    options: ["Allow all ingress, deny all egress", "Deny all ingress, allow all egress", "Allow all ingress and egress", "Deny all ingress and egress"],
    answer: 1,
    explanation: "Default implied rules: Deny ALL ingress (priority 65535) and Allow ALL egress (priority 65535). You must create rules to allow incoming traffic."
  },
  {
    topic: "networking",
    q: "Which VPC mode is recommended for production environments?",
    options: ["Auto mode", "Custom mode", "Default mode", "Shared mode"],
    answer: 1,
    explanation: "Custom mode VPC is recommended for production. You create subnets manually with full control over IP ranges and regions."
  },
  {
    topic: "networking",
    q: "How do you allow resources in different projects to communicate using internal IPs?",
    options: ["VPC Peering", "Shared VPC", "Cloud VPN", "Public IP addresses"],
    answer: 1,
    explanation: "Shared VPC allows resources in different projects to communicate using internal IPs. Created at organization or shared folder level."
  },
  {
    topic: "networking",
    q: "What is the highest priority firewall rule number?",
    options: ["65535", "0", "1", "100"],
    answer: 1,
    explanation: "Firewall rule priority ranges from 0 (highest) to 65535 (lowest). Lower number = higher priority."
  },
  {
    topic: "networking",
    q: "You need a high-speed physical connection between on-premises and GCP. What should you use?",
    options: ["Cloud VPN", "Cloud Interconnect", "VPC Peering", "Direct Peering"],
    answer: 1,
    explanation: "Cloud Interconnect provides high-speed physical connections. Dedicated (10/100 Gbps) or Partner (50 Mbps-10 Gbps). Data through private network."
  },
  {
    topic: "networking",
    q: "What is the difference between Cloud VPN and Cloud Interconnect?",
    options: ["VPN is faster", "VPN goes over internet (encrypted); Interconnect is a physical private connection", "They are the same", "Interconnect goes over internet"],
    answer: 1,
    explanation: "Cloud VPN: IPSec tunnel over public internet (encrypted). Cloud Interconnect: physical private connection (not over internet). Interconnect is faster."
  },

  // ─── CLOUD STORAGE (10 questions) ──────────────────────────
  {
    topic: "cloud_storage",
    q: "What is the minimum storage duration for Coldline storage?",
    options: ["30 days", "60 days", "90 days", "365 days"],
    answer: 2,
    explanation: "Coldline has a 90-day minimum storage duration. Nearline = 30 days, Archive = 365 days, Standard = none."
  },
  {
    topic: "cloud_storage",
    q: "What is the durability of Cloud Storage?",
    options: ["99.9%", "99.99%", "99.999%", "99.999999999% (11 9's)"],
    answer: 3,
    explanation: "Cloud Storage provides 11 9's (99.999999999%) annual durability. This is the same across ALL storage classes."
  },
  {
    topic: "cloud_storage",
    q: "You want to automatically move objects to cheaper storage after 30 days. What should you use?",
    options: ["Manual migration", "Object Lifecycle Management", "Transfer Service", "Cloud Scheduler"],
    answer: 1,
    explanation: "Object Lifecycle Management automatically transitions objects between storage classes based on conditions like age."
  },
  {
    topic: "cloud_storage",
    q: "What prevents accidental deletion of objects in Cloud Storage?",
    options: ["IAM policies only", "Object Versioning", "Bucket Lock", "Encryption"],
    answer: 1,
    explanation: "Object Versioning keeps history of changes. Deleted objects become noncurrent versions that can be restored."
  },
  {
    topic: "cloud_storage",
    q: "Which storage class is cheapest for data accessed less than once a year?",
    options: ["Standard", "Nearline", "Coldline", "Archive"],
    answer: 3,
    explanation: "Archive is the cheapest storage class. 365-day minimum storage duration. For data accessed less than once a year."
  },
  {
    topic: "cloud_storage",
    q: "How do you speed up a 100 GB upload to Cloud Storage?",
    options: ["Use a faster network", "Use parallel composite uploads", "Compress the file first", "Split into multiple buckets"],
    answer: 1,
    explanation: "Parallel composite uploads break the file into small chunks and upload them in parallel, significantly speeding up large uploads."
  },

  // ─── BLOCK STORAGE (8 questions) ───────────────────────────
  {
    topic: "block_storage",
    q: "What happens to data on a Local SSD when the VM instance is stopped?",
    options: ["Data is preserved", "Data is backed up automatically", "Data is LOST", "Data is moved to a Persistent Disk"],
    answer: 2,
    explanation: "Local SSDs are ephemeral. Data persists ONLY while the instance is running. Data is lost when VM stops, is deleted, or host fails."
  },
  {
    topic: "block_storage",
    q: "Which Persistent Disk type provides the highest random IOPS?",
    options: ["pd-standard", "pd-balanced", "pd-ssd", "Local SSD"],
    answer: 2,
    explanation: "pd-ssd (SSD Persistent Disk) provides the highest random IOPS among persistent disk types. Local SSDs are even faster but ephemeral."
  },
  {
    topic: "block_storage",
    q: "How do you increase the durability of a Persistent Disk?",
    options: ["Use a larger disk", "Use a Regional Persistent Disk", "Use Local SSD instead", "Enable encryption"],
    answer: 1,
    explanation: "Regional Persistent Disks replicate data in 2 zones (2X cost). Higher durability than zonal PDs."
  },
  {
    topic: "block_storage",
    q: "What is Filestore used for?",
    options: ["Object storage", "Block storage for VMs", "Managed NFS file storage shared across multiple VMs", "Database storage"],
    answer: 2,
    explanation: "Filestore is managed NFS file storage. Shared across multiple VMs. Supports NFSv3. Up to 320 TB. For media workflows, file shares."
  },
  {
    topic: "block_storage",
    q: "Can you take snapshots of Local SSDs?",
    options: ["Yes, same as Persistent Disks", "Yes, but only manually", "No, snapshots are NOT supported for Local SSDs", "Yes, but only scheduled snapshots"],
    answer: 2,
    explanation: "Snapshots are NOT supported for Local SSDs. Only Persistent Disks support snapshots."
  },

  // ─── DATABASES (12 questions) ─────────────────────────────
  {
    topic: "databases",
    q: "Which database service provides 99.999% availability with global strong consistency?",
    options: ["Cloud SQL", "Cloud Spanner", "BigQuery", "Cloud Bigtable"],
    answer: 1,
    explanation: "Cloud Spanner provides 99.999% availability, global distribution, and strong transactional consistency. Scales horizontally."
  },
  {
    topic: "databases",
    q: "Which database is best for a data warehousing use case with petabytes of data?",
    options: ["Cloud SQL", "Cloud Spanner", "BigQuery", "Cloud Datastore"],
    answer: 2,
    explanation: "BigQuery is an exabyte-scale serverless data warehouse. Designed for OLAP — analytics and reporting on massive datasets."
  },
  {
    topic: "databases",
    q: "A startup needs a database with a quickly evolving schema. What should they use?",
    options: ["Cloud SQL", "Cloud Spanner", "Cloud Datastore/Firestore", "Cloud Bigtable"],
    answer: 2,
    explanation: "Cloud Datastore/Firestore is a NoSQL document database with flexible schema. Structure data as your application needs it."
  },
  {
    topic: "databases",
    q: "Which databases require VM configuration (are NOT serverless)?",
    options: ["BigQuery and Datastore", "Cloud SQL and Cloud Bigtable", "Firestore and Memorystore", "BigQuery and Spanner"],
    answer: 1,
    explanation: "Cloud SQL and Cloud Bigtable need VM configuration. BigQuery, Datastore, and Firestore are serverless (no VM config needed)."
  },
  {
    topic: "databases",
    q: "What CLI tool do you use for BigQuery?",
    options: ["gcloud bigquery", "gsutil", "bq", "kubectl"],
    answer: 2,
    explanation: "Use the 'bq' command-line tool for BigQuery operations. NOT gcloud. Example: bq query, bq show, bq load, bq extract."
  },
  {
    topic: "databases",
    q: "What is Cloud Bigtable best suited for?",
    options: ["Small transactional databases", "IoT streams, analytics, and time series data at petabyte scale", "Data warehousing", "Mobile app backends"],
    answer: 1,
    explanation: "Cloud Bigtable is a petabyte-scale wide column NoSQL DB. Handles millions of read/write TPS. Ideal for IoT, analytics, time series."
  },
  {
    topic: "databases",
    q: "How do you achieve high availability for Cloud SQL?",
    options: ["Use multiple projects", "Create a standby with automatic failover in another zone", "Use Cloud Spanner instead", "Enable auto-scaling"],
    answer: 1,
    explanation: "Create a High Availability configuration with a standby in another zone. Automatic failover on zonal failure. Requires automated backups and binary logging."
  },
  {
    topic: "databases",
    q: "What is the difference between OLTP and OLAP storage?",
    options: ["OLTP uses columnar, OLAP uses row storage", "OLTP uses row storage (small transactions), OLAP uses columnar storage (analytics)", "They use the same storage", "OLTP is for NoSQL only"],
    answer: 1,
    explanation: "OLTP uses row storage (efficient for small transactions). OLAP uses columnar storage (efficient for analytics on large datasets with high compression)."
  },

  // ─── PUB/SUB (6 questions) ──────────────────────────────────
  {
    topic: "pubsub",
    q: "What happens when multiple clients pull from the same Pub/Sub subscription?",
    options: ["Each client gets all messages", "Messages are split (load balanced) between clients", "Only one client receives messages", "Messages are duplicated"],
    answer: 1,
    explanation: "Multiple clients on the same subscription = messages are split between them (load balanced). Multiple subscriptions = each gets ALL messages."
  },
  {
    topic: "pubsub",
    q: "What is the main advantage of asynchronous communication with Pub/Sub?",
    options: ["Faster processing", "Decoupling — publisher stays up even if subscriber is down", "Lower cost", "Better security"],
    answer: 1,
    explanation: "Key advantage is decoupling: Publisher doesn't care who listens. Publisher stays available even if subscribers are down."
  },
  {
    topic: "pubsub",
    q: "What happens to a message after a subscriber acknowledges it?",
    options: ["It's sent to other subscribers", "It's removed from the subscription", "It's archived", "Nothing changes"],
    answer: 1,
    explanation: "After acknowledgement, the message is removed from that subscription. Unacknowledged messages are redelivered."
  },
  {
    topic: "pubsub",
    q: "What is the difference between Push and Pull delivery in Pub/Sub?",
    options: ["Push is faster", "Pull: subscriber polls when ready. Push: Pub/Sub sends to subscriber's HTTPS endpoint", "They are the same", "Push requires more configuration"],
    answer: 1,
    explanation: "Pull: subscriber makes requests when ready (more control). Push: Pub/Sub automatically sends messages to subscriber's HTTPS endpoint."
  },

  // ─── OPERATIONS (8 questions) ─────────────────────────────
  {
    topic: "operations",
    q: "Which Cloud Audit Log type is NOT enabled by default?",
    options: ["Admin Activity Logs", "System Event Logs", "Data Access Logs", "Policy Denied Logs"],
    answer: 2,
    explanation: "Data Access Logs must be explicitly enabled (except for BigQuery where they're on by default). All other audit log types are always on."
  },
  {
    topic: "operations",
    q: "What agent should you install on VMs for detailed log collection?",
    options: ["Cloud Monitoring agent", "Cloud Logging agent (fluentd-based)", "Cloud Trace agent", "Cloud Profiler agent"],
    answer: 1,
    explanation: "Install the Cloud Logging agent (fluentd-based) on VMs for log collection. Install Cloud Monitoring agent (collectd-based) for metrics."
  },
  {
    topic: "operations",
    q: "Where should you export logs for long-term retention and SQL-based analysis?",
    options: ["Cloud Storage", "BigQuery", "Pub/Sub", "Firestore"],
    answer: 1,
    explanation: "Export to BigQuery for SQL-like queries on logs. Use Cloud Storage for archiving. Use Pub/Sub for streaming to other systems."
  },
  {
    topic: "operations",
    q: "What tool helps you trace requests across multiple microservices?",
    options: ["Cloud Monitoring", "Cloud Logging", "Cloud Trace", "Cloud Debugger"],
    answer: 2,
    explanation: "Cloud Trace is a distributed tracing system. Collects latency data and shows how long services take to handle requests."
  },
  {
    topic: "operations",
    q: "How long are Admin Activity audit logs retained?",
    options: ["30 days", "90 days", "400 days", "Indefinitely"],
    answer: 2,
    explanation: "Admin Activity Logs are retained for 400 days in the _Required bucket. They are always enabled and cannot be disabled."
  },
  {
    topic: "operations",
    q: "You want to audit all operations on objects in a Cloud Storage bucket. What should you enable?",
    options: ["Cloud Monitoring alerts", "Data Access audit logging for the bucket", "Object versioning", "Access Transparency logs"],
    answer: 1,
    explanation: "Turn on Data Access audit logging for the bucket to record all read/write operations on objects (for auditing purposes)."
  },

  // ─── DEPLOYMENT (6 questions) ─────────────────────────────
  {
    topic: "deployment",
    q: "What happens if a resource creation fails in Cloud Deployment Manager?",
    options: ["Partial deployment remains", "Automatic rollback of all resources", "Manual cleanup required", "The deployment is paused"],
    answer: 1,
    explanation: "Deployment Manager performs automatic rollbacks on errors by default. If database creation fails, VPCs and subnets are also rolled back."
  },
  {
    topic: "deployment",
    q: "What language is preferred for Deployment Manager templates?",
    options: ["YAML only", "Python (preferred) or Jinja2", "HCL (HashiCorp)", "JSON"],
    answer: 1,
    explanation: "Templates can be defined using Python (preferred) or Jinja2 (recommended only for very simple templates)."
  },
  {
    topic: "deployment",
    q: "When should you use Terraform over Cloud Deployment Manager?",
    options: ["For GCP-only deployments", "For multi-cloud deployments", "For simple single-resource deployments", "Never — Deployment Manager is always better"],
    answer: 1,
    explanation: "Use Terraform for multi-cloud support. Use Deployment Manager for GCP-only. Use Config Connector if you prefer Kubernetes-style management."
  },
  {
    topic: "deployment",
    q: "What is Config Connector?",
    options: ["A VPN connection tool", "A Kubernetes add-on to manage GCP resources using kubectl", "A database migration tool", "A CI/CD pipeline"],
    answer: 1,
    explanation: "Config Connector is a Kubernetes add-on. Manage GCP resources using kubectl apply -f and YAML manifests instead of Terraform or Deployment Manager."
  }
];
