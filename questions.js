const QUESTIONS = [
  {
    q: "Which command shows the current working directory?",
    options: ["ls", "pwd", "cd", "cat"],
  },
  {
    q: "Which command lists files and folders in a directory?",
    options: ["ls", "cd", "pwd", "touch"],
  },
  {
    q: "Which command is used to create a new directory?",
    options: ["touch", "mkdir", "cd", "rm"],
  },
  {
    q: "Which command creates a new empty file?",
    options: ["touch", "mkdir", "nano", "cat"],
  },
  {
    q: "Which command is used to change the current directory?",
    options: ["pwd", "ls", "cd", "mv"],
  },
  {
    q: "Which command displays the content of a file?",
    options: ["echo", "cat", "touch", "vi"],
  },
  {
    q: "Which command is used to print text on the terminal or write text into a file?",
    options: ["cat", "echo", "nano", "pwd"],
  },
  {
    q: "Which command opens the Nano text editor?",
    options: ["vi", "nano", "cat", "touch"],
  },
  {
    q: "Which command opens the Vi text editor?",
    options: ["nano", "vi", "cat", "echo"],
  },
  {
    q: "Which command is used to copy files?",
    options: ["mv", "cp", "rm", "cat"],
  },
  {
    q: "Which command is used to move or rename files?",
    options: ["cp", "mv", "rm", "touch"],
  },
  {
    q: "Which command deletes files?",
    options: ["rmdir", "rm", "mv", "cp"],
  },
  {
    q: "Which command deletes only empty directories?",
    options: ["rm", "rm -r", "rmdir", "mkdir"],
  },
  {
    q: "Which command is used to delete a non-empty directory along with its contents?",
    options: ["rmdir", "rm -r", "mv", "cp"],
  },
  {
    q: "Which git command uploads local commits to a remote repository?",
    options: ["git clone", "git pull", "git push", "git fetch"],
  },
  {
    q: "Which git command downloads changes from a remote repository and merges them into the current branch?",
    options: ["git push", "git pull", "git clone", "git branch"],
  },
  {
    q: "Which git command is used to download a complete copy of a remote repository for the first time?",
    options: ["git pull", "git clone", "git push", "git init"],
  },
  {
    q: "Which command is used to create a new branch in Git?",
    options: [
      "git branch <name>",
      "git checkout -m <name>",
      "git commit <name>",
      "git merge <name>",
    ],
  },
  {
    q: "Which command switches to a different existing branch?",
    options: ["git branch", "git checkout", "git push", "git clone"],
  },
  {
    q: "What is the purpose of branching in Git?",
    options: [
      "To delete old commits",
      "To work on features independently without affecting the main code",
      "To upload the code to GitHub",
      "To compress files",
    ],
  },
  {
    q: "Which command records staged changes with a message into the local repository history?",
    options: ["git add", "git commit", "git push", "git clone"],
  },
  {
    q: "Which command is used to stage changes before committing them?",
    options: ["git commit", "git add", "git push", "git pull"],
  },
  {
    q: "What does `git init` do?",
    options: [
      "Uploads a repository to GitHub",
      "Initializes a new local Git repository",
      "Deletes a repository",
      "Clones a repository",
    ],
  },
  {
    q: "What is GitHub mainly used for?",
    options: [
      "Writing Java code only",
      "Hosting and collaborating on Git repositories online",
      "Running Jenkins pipelines",
      "Configuring servers",
    ],
  },
  {
    q: "Which GitHub feature is used to propose and review code changes before merging into the main branch?",
    options: ["Issue", "Pull Request", "Wiki", "Release"],
  },
  {
    q: "Which GitHub feature allows tracking bugs, tasks, and enhancement requests?",
    options: ["Pull Request", "Actions", "Issues", "Fork"],
  },
  {
    q: "What is Maven mainly used for in a Java project?",
    options: [
      "Version control",
      "Build automation and dependency management",
      "Server configuration",
      "Continuous monitoring",
    ],
  },
  {
    q: "Which Maven file contains project configuration, dependencies, and plugins?",
    options: ["build.xml", "pom.xml", "settings.json", "maven.cfg"],
  },
  {
    q: "Which Maven command compiles, tests, and packages the project into a JAR/WAR file?",
    options: ["mvn install", "mvn clean", "mvn package", "mvn deploy only"],
  },
  {
    q: "Which Maven command removes previously compiled files and build artifacts?",
    options: ["mvn clean", "mvn package", "mvn test", "mvn compile"],
  },
  {
    q: "What is a Jenkins Freestyle project mainly used for?",
    options: [
      "Writing infrastructure as code",
      "Creating a simple, UI-configured build/automation job",
      "Managing Kubernetes clusters",
      "Hosting Git repositories",
    ],
  },
  {
    q: "In a Jenkins Freestyle project, where do you configure the source code repository?",
    options: [
      "Build Triggers section",
      "Source Code Management section",
      "Post-build Actions",
      "Pipeline script",
    ],
  },
  {
    q: "Which Jenkins section is used to define what happens automatically after a build finishes (e.g., sending notifications)?",
    options: [
      "Build Triggers",
      "Source Code Management",
      "Post-build Actions",
      "Build Environment",
    ],
  },
  {
    q: "Which Jenkins feature allows a Freestyle job to start automatically when new code is pushed to the repository?",
    options: [
      "Post-build Actions",
      "Build Triggers (e.g., webhook/poll SCM)",
      "Build Environment",
      "Parameters",
    ],
  },
  {
    q: "What is a Jenkins Pipeline mainly used for?",
    options: [
      "Manual one-time builds only",
      "Defining the entire build/deploy process as code",
      "Hosting source code",
      "Editing files",
    ],
  },
  {
    q: "Which file is commonly used to define a Jenkins Pipeline as code?",
    options: ["pom.xml", "Jenkinsfile", "Dockerfile", "build.yml"],
  },
  {
    q: "Which of the following is a Jenkins Pipeline syntax style with a simplified, structured format?",
    options: [
      "Freestyle syntax",
      "Declarative Pipeline",
      "Waterfall syntax",
      "YAML-only syntax",
    ],
  },
  {
    q: 'In a Jenkins Pipeline, what is a "stage" used for?',
    options: [
      "To store credentials",
      "To represent a distinct phase of the pipeline, like Build, Test, or Deploy",
      "To configure SSH keys",
      "To create a new branch",
    ],
  },
  {
    q: "What is the primary goal of DevOps?",
    options: [
      "To separate development and operations teams completely",
      "To improve collaboration between development and operations for faster, reliable delivery",
      "To eliminate testing",
      "To replace all manual work with hardware",
    ],
  },
  {
    q: "Which of the following is a key DevOps practice?",
    options: [
      "Manual deployments only",
      "Continuous Integration and Continuous Delivery (CI/CD)",
      "Avoiding automation",
      "Working in isolated silos",
    ],
  },
  {
    q: "What does CI (Continuous Integration) mainly focus on?",
    options: [
      "Deploying to production without testing",
      "Frequently merging and testing code changes into a shared repository",
      "Writing documentation only",
      "Manual code review only",
    ],
  },
  {
    q: "What does CD commonly stand for in the CI/CD DevOps pipeline context?",
    options: [
      "Code Development",
      "Continuous Delivery/Deployment",
      "Central Database",
      "Code Distribution",
    ],
  },
  {
    q: "What is a key characteristic of the Waterfall model in software development?",
    options: [
      "Iterative and flexible development",
      "Sequential phases where each phase must complete before the next begins",
      "Continuous deployment of small changes",
      "No documentation required",
    ],
  },
  {
    q: "Which of the following is a common drawback of the Waterfall model?",
    options: [
      "Too much collaboration",
      "Difficult to accommodate changes once a phase is completed",
      "Too fast for large projects",
      "No planning required",
    ],
  },
  {
    q: "In the Waterfall model, which phase typically comes first?",
    options: [
      "Testing",
      "Requirements gathering/analysis",
      "Deployment",
      "Maintenance",
    ],
  },
  {
    q: "What is SSH mainly used for?",
    options: [
      "Compressing files",
      "Securely connecting to and managing remote servers",
      "Managing Jenkins jobs",
      "Creating Git branches",
    ],
  },
  {
    q: "Which SSH-related file typically stores a user's public keys for passwordless authentication on a remote server?",
    options: [
      "known_hosts only",
      "authorized_keys",
      "config.yml",
      "id_rsa.pub only, never used remotely",
    ],
  },
  {
    q: "What is Ansible mainly used for in DevOps?",
    options: [
      "Version control",
      "Configuration management and automation of IT tasks",
      "Building Java projects",
      "Hosting code repositories",
    ],
  },
  {
    q: "Which file in Ansible lists the remote servers/hosts to be managed?",
    options: ["playbook.yml", "inventory file", "ansible.cfg only", "Jenkinsfile"],
  },
  {
    q: "What is an Ansible Playbook?",
    options: [
      "A single shell command",
      "A YAML file that defines a set of automation tasks to run on managed hosts",
      "A Jenkins plugin",
      "A Git branch",
    ],
  },
];

const MARKS_PER_QUESTION = 5;
const TOTAL_MARKS = QUESTIONS.length * MARKS_PER_QUESTION;
const OPTION_LABELS = ["A", "B", "C", "D"];

/* obfuscated answer payload — not human-readable in sources */
const __CX_PAYLOAD =
  "W2Fpb3R8hYqTmKGmrLS+wsvR2d7n7PX6AwsRFhwlLTI4QElOV1xlanN4gYaPlJ2iq7A=";
