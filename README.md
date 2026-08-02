# ☁️ AWS Three-Tier Web Architecture

![AWS](https://img.shields.io/badge/AWS-Cloud-orange?style=for-the-badge&logo=amazonaws)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-16-339933?style=for-the-badge&logo=nodedotjs)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-1.30-009639?style=for-the-badge&logo=nginx)

A **production-grade**, highly available three-tier web application deployed on AWS — featuring a React frontend, Node.js/Express REST API, and MySQL database on Amazon RDS, all running across multiple availability zones with load balancing and security-hardened networking.

---

## 🖥️ Live Project Preview

![AWS Three-Tier Web Application Preview](https://qddwpcrdlaxixmdkgtsz.supabase.co/storage/v1/object/sign/gihtub/aws%20three%20tier%20architecture%20project.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zODk0Y2JlYS03NWVhLTQ2OTYtYWI3Yi1mZmJkYzNlODJiNDYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJnaWh0dWIvYXdzIHRocmVlIHRpZXIgYXJjaGl0ZWN0dXJlIHByb2plY3QucG5nIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc4NTY3MTA2NiwiZXhwIjozMzMyMTY3MTA2Nn0.S9F8NTz-6abrXw6A0cbdRnR4rRX_lFvCO3_L2rlua_o)

---

## 📐 Architecture Overview

```mermaid
graph TB
    subgraph Internet
        User[("🌐 Users")]
    end

    subgraph AWS["☁️ AWS Cloud - us-east-1"]
        IGW["🌍 Internet Gateway"]

        subgraph VPC["VPC (10.0.0.0/16)"]

            subgraph PublicSubnets["Public Subnets"]
                direction LR
                subgraph AZ1_Public["AZ-1 (10.0.1.0/24)"]
                    WEB1["🖥️ Web Server 1<br/>Nginx + React"]
                end
                subgraph AZ2_Public["AZ-2 (10.0.2.0/24)"]
                    WEB2["🖥️ Web Server 2<br/>Nginx + React"]
                end
            end

            ELB["⚖️ External ALB<br/>Internet-Facing"]

            subgraph PrivateSubnets_App["Private Subnets - App Tier"]
                direction LR
                subgraph AZ1_App["AZ-1 (10.0.3.0/24)"]
                    APP1["⚙️ App Server 1<br/>Node.js + PM2"]
                end
                subgraph AZ2_App["AZ-2 (10.0.4.0/24)"]
                    APP2["⚙️ App Server 2<br/>Node.js + PM2"]
                end
            end

            ILB["⚖️ Internal ALB"]

            subgraph PrivateSubnets_DB["Private Subnets - DB Tier"]
                direction LR
                subgraph AZ1_DB["AZ-1 (10.0.5.0/24)"]
                    DB1[("🗄️ MySQL RDS<br/>Primary")]
                end
                subgraph AZ2_DB["AZ-2 (10.0.6.0/24)"]
                    DB2[("🗄️ Standby<br/>Subnet")]
                end
            end

            NAT["🔁 NAT Gateway"]
        end
    end

    User --> IGW
    IGW --> ELB
    ELB --> WEB1
    ELB --> WEB2
    WEB1 --> ILB
    WEB2 --> ILB
    ILB --> APP1
    ILB --> APP2
    APP1 --> DB1
    APP2 --> DB1
    NAT -.- APP1
    NAT -.- APP2

    style AWS fill:#1a1a2e,stroke:#6c63ff,color:#fff
    style VPC fill:#0f1029,stroke:#00d4ff,color:#fff
    style ELB fill:#ff9900,stroke:#fff,color:#fff
    style ILB fill:#ff9900,stroke:#fff,color:#fff
```

---

## 🔒 Security Architecture

```mermaid
graph LR
    subgraph SG["Security Group Chain"]
        ELB_SG["InternetFacing-lb-sg<br/>Inbound: 80 from 0.0.0.0/0"] --> WT_SG["webtier-sg<br/>Inbound: 80 from ELB-SG"]
        WT_SG --> ILB_SG["internal-lb-sg<br/>Inbound: 80 from webtier-sg"]
        ILB_SG --> APP_SG["privateinstances-sg<br/>Inbound: 4000 from ILB-SG"]
        APP_SG --> DB_SG["DB-sg<br/>Inbound: 3306 from APP-SG"]
    end

    style ELB_SG fill:#ff9900,stroke:#fff,color:#fff
    style WT_SG fill:#6c63ff,stroke:#fff,color:#fff
    style ILB_SG fill:#ff9900,stroke:#fff,color:#fff
    style APP_SG fill:#6c63ff,stroke:#fff,color:#fff
    style DB_SG fill:#00d4ff,stroke:#fff,color:#fff
```

Each tier can **only** communicate with its adjacent tier through the load balancer, enforcing strict network isolation.

---

## 🗂️ Network Layout

| Subnet | CIDR Block | AZ | Type | Purpose |
|--------|-----------|-----|------|---------|
| `public-subnet-webapp-AZ-1` | 10.0.1.0/24 | us-east-1a | Public | Web Servers |
| `public-subnet-webapp-AZ-2` | 10.0.2.0/24 | us-east-1b | Public | Web Servers |
| `private-subnet-webapp-AZ-1` | 10.0.3.0/24 | us-east-1a | Private | App Servers |
| `private-subnet-webapp-AZ-2` | 10.0.4.0/24 | us-east-1b | Private | App Servers |
| `private-DB-webapp-AZ-1` | 10.0.5.0/24 | us-east-1a | Private | RDS Database |
| `private-DB-webapp-AZ-2` | 10.0.6.0/24 | us-east-1b | Private | RDS Database |

---

## ✨ Features

- **High Availability** — Multi-AZ deployment across `us-east-1a` and `us-east-1b`
- **Load Balancing** — External ALB for web traffic, Internal ALB for app-tier routing
- **Network Isolation** — App and database tiers in private subnets, no direct internet access
- **Security Groups Chain** — Each tier's security group only allows traffic from the previous tier
- **NAT Gateway** — Enables outbound internet access for private subnet instances (updates, packages)
- **Encrypted Storage** — RDS encrypted at rest with AWS KMS
- **Process Management** — PM2 keeps the Node.js app running with automatic restarts
- **Reverse Proxy** — Nginx serves React static files and proxies API calls to the internal ALB

---

## 🛠️ Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | React | 18.1 | Single-page application (SPA) |
| **Web Server** | Nginx | 1.30 | Static file serving & reverse proxy |
| **Backend** | Node.js + Express | 16.20 | REST API server |
| **Process Manager** | PM2 | Latest | Process management & auto-restart |
| **Database** | MySQL on Amazon RDS | 8.4.9 | Relational data storage |
| **Compute** | Amazon EC2 | t2.micro / t4g.micro | Web & App tier instances |
| **Load Balancer** | Application Load Balancer | v2 | HTTP/HTTPS traffic distribution |
| **Networking** | VPC, Subnets, IGW, NAT GW | — | Network isolation & routing |
| **Storage** | Amazon S3 | — | Artifact & asset storage |
| **Identity** | IAM | — | Access management |

---

## 📋 Prerequisites & CLI Setup

Ensure you have the AWS CLI configured with administrator credentials:

```bash
# 1. Configure AWS CLI credentials
aws configure
# AWS Access Key ID [None]: AKIAXXXXXXXXXXXXXXXX
# AWS Secret Access Key [None]: ****************************************
# Default region name [None]: us-east-1
# Default output format [None]: json

# 2. Verify identity
aws sts get-caller-identity
```

---

## 🚀 Complete Step-by-Step Deployment Commands

Follow these unskipped setup commands to deploy the infrastructure via AWS CLI and shell scripts.

---

### Step 1: Create VPC, Subnets & Internet Gateway

```bash
# 1. Create VPC (10.0.0.0/16)
VPC_ID=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=three-tier-vpc}]' --query 'Vpc.VpcId' --output text)

# Enable DNS Hostnames & Resolution
aws ec2 modify-vpc-attribute --vpc-id $VPC_ID --enable-dns-hostnames '{"Value":true}'
aws ec2 modify-vpc-attribute --vpc-id $VPC_ID --enable-dns-support '{"Value":true}'

# 2. Create Public Subnets
PUB_SUB1=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.1.0/24 --availability-zone us-east-1a --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=public-subnet-webapp-AZ-1}]' --query 'Subnet.SubnetId' --output text)
PUB_SUB2=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.2.0/24 --availability-zone us-east-1b --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=public-subnet-webapp-AZ-2}]' --query 'Subnet.SubnetId' --output text)

# Enable Auto-Assign Public IP on Public Subnets
aws ec2 modify-subnet-attribute --subnet-id $PUB_SUB1 --map-public-ip-on-launch
aws ec2 modify-subnet-attribute --subnet-id $PUB_SUB2 --map-public-ip-on-launch

# 3. Create Private App Subnets
APP_SUB1=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.3.0/24 --availability-zone us-east-1a --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=private-subnet-webapp-AZ-1}]' --query 'Subnet.SubnetId' --output text)
APP_SUB2=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.4.0/24 --availability-zone us-east-1b --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=private-subnet-webapp-AZ-2}]' --query 'Subnet.SubnetId' --output text)

# 4. Create Private DB Subnets
DB_SUB1=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.5.0/24 --availability-zone us-east-1a --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=private-DB-webapp-AZ-1}]' --query 'Subnet.SubnetId' --output text)
DB_SUB2=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.6.0/24 --availability-zone us-east-1b --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=private-DB-webapp-AZ-2}]' --query 'Subnet.SubnetId' --output text)

# 5. Create & Attach Internet Gateway (IGW)
IGW_ID=$(aws ec2 create-internet-gateway --tag-specifications 'ResourceType=internet-gateway,Tags=[{Key=Name,Value=three-tier-igw}]' --query 'InternetGateway.InternetGatewayId' --output text)
aws ec2 attach-internet-gateway --vpc-id $VPC_ID --internet-gateway-id $IGW_ID
```

---

### Step 2: NAT Gateway & Route Tables

```bash
# 1. Allocate Elastic IP & Create NAT Gateway in Public Subnet 1
EIP_ALLOC=$(aws ec2 allocate-address --domain vpc --tag-specifications 'ResourceType=elastic-ip,Tags=[{Key=Name,Value=three-tier-natgw-eip}]' --query 'AllocationId' --output text)
NATGW_ID=$(aws ec2 create-nat-gateway --subnet-id $PUB_SUB1 --allocation-id $EIP_ALLOC --tag-specifications 'ResourceType=natgateway,Tags=[{Key=Name,Value=three-tier-natgw-az1}]' --query 'NatGateway.NatGatewayId' --output text)

# 2. Create Public Route Table & Route to Internet Gateway
PUB_RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --tag-specifications 'ResourceType=route-table,Tags=[{Key=Name,Value=public-rt}]' --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route --route-table-id $PUB_RT --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW_ID

# Associate Public Subnets with Public Route Table
aws ec2 associate-route-table --subnet-id $PUB_SUB1 --route-table-id $PUB_RT
aws ec2 associate-route-table --subnet-id $PUB_SUB2 --route-table-id $PUB_RT

# 3. Create Private Route Table & Route to NAT Gateway
PRIV_RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --tag-specifications 'ResourceType=route-table,Tags=[{Key=Name,Value=private-rt}]' --query 'RouteTable.RouteTableId' --output text)

# Wait for NAT Gateway to become available before adding route
aws ec2 wait nat-gateway-available --nat-gateway-ids $NATGW_ID
aws ec2 create-route --route-table-id $PRIV_RT --destination-cidr-block 0.0.0.0/0 --nat-gateway-id $NATGW_ID

# Associate Private Subnets with Private Route Table
aws ec2 associate-route-table --subnet-id $APP_SUB1 --route-table-id $PRIV_RT
aws ec2 associate-route-table --subnet-id $APP_SUB2 --route-table-id $PRIV_RT
aws ec2 associate-route-table --subnet-id $DB_SUB1 --route-table-id $PRIV_RT
aws ec2 associate-route-table --subnet-id $DB_SUB2 --route-table-id $PRIV_RT
```

---

### Step 3: Create Security Groups Chain

```bash
# 1. External Load Balancer Security Group
ELB_SG=$(aws ec2 create-security-group --group-name InternetFacing-lb-sg --description "External ALB Security Group" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $ELB_SG --protocol tcp --port 80 --cidr 0.0.0.0/0

# 2. Web Tier Security Group
WEB_SG=$(aws ec2 create-security-group --group-name webtier-sg --description "Web Tier Security Group" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $WEB_SG --protocol tcp --port 80 --source-group $ELB_SG

# 3. Internal Load Balancer Security Group
ILB_SG=$(aws ec2 create-security-group --group-name internal-lb-sg --description "Internal ALB Security Group" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $ILB_SG --protocol tcp --port 80 --source-group $WEB_SG

# 4. App Tier Private Instances Security Group
APP_SG=$(aws ec2 create-security-group --group-name privateinstances-sg --description "App Tier Private Instances SG" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $APP_SG --protocol tcp --port 4000 --source-group $ILB_SG

# 5. Database Security Group
DB_SG=$(aws ec2 create-security-group --group-name DB-sg --description "Amazon RDS DB Security Group" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $DB_SG --protocol tcp --port 3306 --source-group $APP_SG
```

---

### Step 4: Provision Amazon RDS MySQL Database

```bash
# 1. Create DB Subnet Group
aws rds create-db-subnet-group \
  --db-subnet-group-name three-tier-sb-group \
  --db-subnet-group-description "Private DB Subnet Group" \
  --subnet-ids $DB_SUB1 $DB_SUB2

# 2. Launch Amazon RDS MySQL Instance
aws rds create-db-instance \
  --db-instance-identifier database-1 \
  --db-instance-class db.t4g.micro \
  --engine mysql \
  --engine-version 8.4.9 \
  --allocated-storage 20 \
  --storage-type gp2 \
  --master-username admin \
  --master-user-password "YOUR_SECURE_PASSWORD" \
  --vpc-security-group-ids $DB_SG \
  --db-subnet-group-name three-tier-sb-group \
  --no-publicly-accessible \
  --backup-retention-period 1

# 3. Wait for RDS Instance to become Available
aws rds wait db-instance-available --db-instance-identifier database-1

# 4. Fetch RDS Endpoint Address
RDS_ENDPOINT=$(aws rds describe-db-instances --db-instance-identifier database-1 --query "DBInstances[0].Endpoint.Address" --output text)
echo "RDS Endpoint: $RDS_ENDPOINT"
```

#### SQL Schema Initialization Script:
Once connected to the RDS database, execute the following SQL:

```sql
CREATE DATABASE IF NOT EXISTS webappdb;
USE webappdb;

CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    amount DECIMAL(10,2) NOT NULL,
    description VARCHAR(255) NOT NULL
);
```

---

### Step 5: App Tier Setup (Node.js REST API + Internal ALB)

#### 1. Create IAM Role for EC2 Systems Manager (SSM)
```bash
# Create IAM Role with SSM Trust Policy
cat << 'EOF' > /tmp/ssm-trust-policy.json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "ec2.amazonaws.com" },
      "Action": "sts:AssumeRole"
    }
  ]
}
EOF

aws iam create-role --role-name EC2SSMFullAccessRole --assume-role-policy-document file:///tmp/ssm-trust-policy.json
aws iam attach-role-policy --role-name EC2SSMFullAccessRole --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
aws iam create-instance-profile --instance-profile-name EC2SSMInstanceProfile
aws iam add-role-to-instance-profile --instance-profile-name EC2SSMInstanceProfile --role-name EC2SSMFullAccessRole
```

#### 2. Launch Private App Tier EC2 Instance
```bash
APP_INSTANCE_1=$(aws ec2 run-instances \
  --image-id ami-0022f774911c1d690 \
  --instance-type t2.micro \
  --subnet-id $APP_SUB1 \
  --security-group-ids $APP_SG \
  --iam-instance-profile Name=EC2SSMInstanceProfile \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=App-Server-AZ1}]' \
  --query 'Instances[0].InstanceId' --output text)
```

#### 3. Execute Setup Commands on App Server (via SSM / Shell)
```bash
# --- Commands executed on App Server ---
# 1. Install Node.js 16 & PM2 Process Manager
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
source ~/.bashrc
nvm install 16
nvm use 16
npm install -g pm2

# 2. Deploy application code & setup DbConfig.js
sudo mkdir -p /usr/bin/app-tier
sudo chown -R ec2-user:ec2-user /usr/bin/app-tier
cd /usr/bin/app-tier

# Write DbConfig.js pointing to RDS Endpoint
cat << EOF > /usr/bin/app-tier/DbConfig.js
module.exports = Object.freeze({
    DB_HOST : "$RDS_ENDPOINT",
    DB_USER : "admin",
    DB_PWD : "YOUR_SECURE_PASSWORD",
    DB_DATABASE : "webappdb"
});
EOF

# 3. Install dependencies & start PM2
cd /usr/bin/app-tier
npm install
pm2 start index.js --name "index"
pm2 save
```

#### 4. Create Internal Application Load Balancer
```bash
# 1. Create Target Group for App Tier (Port 4000)
APP_TG_ARN=$(aws elbv2 create-target-group \
  --name AppTierTargetGroup \
  --protocol HTTP \
  --port 4000 \
  --vpc-id $VPC_ID \
  --health-check-protocol HTTP \
  --health-check-path /health \
  --query 'TargetGroups[0].TargetGroupArn' --output text)

# Register App EC2 Instance to Target Group
aws elbv2 register-targets --target-group-arn $APP_TG_ARN --targets Id=$APP_INSTANCE_1,Port=4000

# 2. Create Internal Load Balancer
ILB_ARN=$(aws elbv2 create-load-balancer \
  --name app-tier-internal-lb \
  --scheme internal \
  --subnets $APP_SUB1 $APP_SUB2 \
  --security-groups $ILB_SG \
  --query 'LoadBalancers[0].LoadBalancerArn' --output text)

# Create Listener on Port 80 forwarding to App Target Group
aws elbv2 create-listener \
  --load-balancer-arn $ILB_ARN \
  --protocol HTTP \
  --port 80 \
  --default-actions Type=forward,TargetGroupArn=$APP_TG_ARN

# Get Internal ALB DNS Name
ILB_DNS=$(aws elbv2 describe-load-balancers --load-balancer-arns $ILB_ARN --query "LoadBalancers[0].DNSName" --output text)
echo "Internal ALB DNS: $ILB_DNS"
```

---

### Step 6: Web Tier Setup (Nginx + React Frontend + External ALB)

#### 1. Launch Public Web Tier EC2 Instance
```bash
WEB_INSTANCE_1=$(aws ec2 run-instances \
  --image-id ami-0022f774911c1d690 \
  --instance-type t2.micro \
  --subnet-id $PUB_SUB1 \
  --security-group-ids $WEB_SG \
  --iam-instance-profile Name=EC2SSMInstanceProfile \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=Demo-web-server}]' \
  --query 'Instances[0].InstanceId' --output text)
```

#### 2. Execute Setup Commands on Web Server (via SSM / Shell)
```bash
# --- Commands executed on Web Server ---
# 1. Install Nginx & Node.js
sudo dnf install -y nginx nodejs
sudo systemctl enable nginx

# 2. Deploy React web-tier code to /home/ec2-user/web-tier
mkdir -p /home/ec2-user/web-tier
cd /home/ec2-user/web-tier

# Build production bundle bypassing ESLint warnings
npm install
DISABLE_ESLINT_PLUGIN=true npm run build

# 3. Configure Nginx Reverse Proxy (/etc/nginx/nginx.conf)
cat << EOF | sudo tee /etc/nginx/nginx.conf
user nginx;
worker_processes auto;
error_log /var/log/nginx/error.log;
pid /run/nginx.pid;

events {
    worker_connections 1024;
}

http {
    include             /etc/nginx/mime.types;
    default_type        application/octet-stream;
    sendfile            on;
    keepalive_timeout   65;

    server {
        listen       80;
        listen       [::]:80;
        server_name  _;

        # Health check endpoint
        location /health {
            default_type text/html;
            return 200 "<!DOCTYPE html><p>Web Tier Health Check</p>\n";
        }

        # React Static Files
        location / {
            root    /home/ec2-user/web-tier/build;
            index index.html index.htm;
            try_files \$uri /index.html;
        }

        # Proxy API calls to Internal Load Balancer
        location /api/ {
            proxy_pass http://$ILB_DNS:80/;
        }
    }
}
EOF

# 4. Restart Nginx
sudo service nginx restart
```

#### 3. Create External Application Load Balancer
```bash
# 1. Create Target Group for Web Tier (Port 80)
WEB_TG_ARN=$(aws elbv2 create-target-group \
  --name Webserver-tg \
  --protocol HTTP \
  --port 80 \
  --vpc-id $VPC_ID \
  --health-check-protocol HTTP \
  --health-check-path /health \
  --query 'TargetGroups[0].TargetGroupArn' --output text)

# Register Web EC2 Instance to Target Group
aws elbv2 register-targets --target-group-arn $WEB_TG_ARN --targets Id=$WEB_INSTANCE_1,Port=80

# 2. Create Internet-Facing Load Balancer
ELB_ARN=$(aws elbv2 create-load-balancer \
  --name web-tier-external-lb \
  --scheme internet-facing \
  --subnets $PUB_SUB1 $PUB_SUB2 \
  --security-groups $ELB_SG \
  --query 'LoadBalancers[0].LoadBalancerArn' --output text)

# Create Listener on Port 80 forwarding to Web Target Group
aws elbv2 create-listener \
  --load-balancer-arn $ELB_ARN \
  --protocol HTTP \
  --port 80 \
  --default-actions Type=forward,TargetGroupArn=$WEB_TG_ARN

# Get External ALB DNS Name
ELB_DNS=$(aws elbv2 describe-load-balancers --load-balancer-arns $ELB_ARN --query "LoadBalancers[0].DNSName" --output text)
echo "External ALB DNS: $ELB_DNS"
```

---

### Step 7: Verification & Testing

```bash
# 1. Test Web Tier Health Check
curl -i http://$ELB_DNS/health
# Response: HTTP/1.1 200 OK -> "<!DOCTYPE html><p>Web Tier Health Check</p>"

# 2. Test End-to-End API Database Pipeline
curl -i http://$ELB_DNS/api/transaction
# Response: HTTP/1.1 200 OK -> {"result":[{"id":1,"amount":"400.00","description":"groceries"}]}
```

Open `http://<ELB_DNS>` in your browser to access the live dashboard!

---

## 🔧 Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| `504 Gateway Timeout` on `/api/*` | App-tier SG missing inbound rule from internal LB SG | Add TCP 4000 inbound rule from `internal-lb-sg` to `privateinstances-sg` |
| `ER_ACCESS_DENIED_ERROR` in PM2 logs | DB password mismatch between `DbConfig.js` and RDS | Update RDS master password via `aws rds modify-db-instance --master-user-password` |
| React build fails with ESLint error | `eslint-config-react-app/jest` incompatibility | Build with `DISABLE_ESLINT_PLUGIN=true npm run build` |
| `404 Not Found` on web tier | React build folder missing | Run `npm run build` in the web-tier directory |
| PM2 shows `errored` status | Database connection failure | Check DbConfig.js credentials and SG rules for port 3306 |
| `pm2: command not found` via SSM | NVM path not loaded in non-interactive shell | Use full path: `/home/ec2-user/.nvm/versions/node/v16.20.2/bin/pm2` |

---

## 🏗️ Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| **ALB over NLB** | Application-level routing needed for path-based proxy (`/api/*`) |
| **Private subnets for app & DB** | Defense-in-depth; no direct internet exposure for sensitive tiers |
| **NAT Gateway** | App servers need outbound access for npm packages and OS updates |
| **PM2 over systemd** | Built-in Node.js process management, zero-downtime restarts, log management |
| **Nginx reverse proxy** | Serves static React build efficiently, proxies API calls to internal ALB |
| **Security Group chaining** | Each tier only accepts traffic from the immediately preceding tier's SG |
| **RDS over self-managed MySQL** | Managed backups, encryption, automated patching, multi-AZ ready |
| **Multi-AZ subnets** | Foundation for high availability even with single instances per AZ |

---

## 💰 Estimated Monthly Cost (us-east-1)

| Resource | Specification | Est. Cost |
|----------|-------------|-----------|
| EC2 (Web Tier) | 2× t2.micro | ~$18.40 |
| EC2 (App Tier) | 2× t2.micro | ~$18.40 |
| RDS MySQL | db.t4g.micro, 20GB | ~$15.50 |
| ALB (External) | 1× ALB | ~$22.50 |
| ALB (Internal) | 1× ALB | ~$22.50 |
| NAT Gateway | 1× NAT GW + data | ~$35.00 |
| **Total** | | **~$132/mo** |

> 💡 **Tip:** Use t2.micro instances in the AWS Free Tier to significantly reduce costs during development.

---

## 🔮 Future Improvements

- [ ] **Auto Scaling Groups** — Automatically scale EC2 instances based on CPU/request load
- [ ] **Multi-AZ RDS** — Enable read replicas for database high availability
- [ ] **CloudFront CDN** — Distribute React static assets via edge locations globally
- [ ] **AWS WAF** — Web Application Firewall for DDoS protection and request filtering
- [ ] **CI/CD Pipeline** — Automate deployments with CodePipeline or GitHub Actions
- [ ] **Infrastructure as Code** — Define all resources using Terraform or CloudFormation
- [ ] **CloudWatch Monitoring** — Dashboards, alarms, and log aggregation
- [ ] **HTTPS/SSL** — Certificate Manager + ALB HTTPS listeners
- [ ] **Secrets Manager** — Store database credentials securely instead of in code

---

## 👨‍💻 About the Architect

> ### 👋 Hello Everyone!
> **My name is Nishan Singh.** I am a **Cloud Engineer & Infrastructure Design Specialist**.
> 
> I specialize in designing and deploying production-grade, highly available, and security-hardened cloud architecture on **Amazon Web Services (AWS)**. My focus is on building resilient multi-tier network topologies, automated deployments, and scalable infrastructure.
> 
> 📬 **Connect with me:** [GitHub Profile](https://github.com/Nishan109)

---

**Designed & Deployed by Nishan Singh** · AWS Three-Tier Web Architecture Project
