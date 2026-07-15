const REVISION_TOPICS = [
  {
    id: "linux-basics",
    title: "1. Linux File & Directory Basics",
    emoji: "📁",
    memory:
      "pwd = WHERE am I · ls = LIST · mkdir = MAKE dir · touch = empty FILE · cd = CHANGE dir · cat = READ · echo = PRINT",
    items: [
      { cmd: "pwd", meaning: "Print working directory — shows your current path." },
      { cmd: "ls", meaning: "List files and folders in the current directory." },
      { cmd: "mkdir mydir", meaning: "Create a new directory named mydir." },
      { cmd: "touch notes.txt", meaning: "Create a new empty file (or update timestamp)." },
      { cmd: "cd /var/log", meaning: "Change into another directory." },
      { cmd: "cat file.txt", meaning: "Display the full contents of a file." },
      { cmd: 'echo "hello" > out.txt', meaning: "Print text to terminal, or write it into a file." },
    ],
  },
  {
    id: "editors-files",
    title: "2. Editors & File Operations",
    emoji: "✏️",
    memory:
      "nano / vi = EDIT · cp = COPY · mv = MOVE/RENAME · rm = DELETE file · rmdir = empty DIR only · rm -r = DIR + contents",
    items: [
      { cmd: "nano file.txt", meaning: "Open Nano (beginner-friendly editor)." },
      { cmd: "vi file.txt", meaning: "Open Vi / Vim editor." },
      { cmd: "cp a.txt b.txt", meaning: "Copy a file (source → destination)." },
      { cmd: "mv old.txt new.txt", meaning: "Move or rename a file/directory." },
      { cmd: "rm file.txt", meaning: "Delete a file." },
      { cmd: "rmdir emptydir", meaning: "Delete only an empty directory." },
      {
        cmd: "rm -r folder/",
        meaning: "Delete a non-empty directory and everything inside it.",
      },
    ],
  },
  {
    id: "git",
    title: "3. Git Essentials",
    emoji: "🌿",
    memory:
      "init = start repo · add = STAGE · commit = SAVE locally · push = UPLOAD · pull = DOWNLOAD+MERGE · clone = first COPY · branch = isolate work · checkout = SWITCH",
    items: [
      { cmd: "git init", meaning: "Initialize a new local Git repository." },
      { cmd: "git add .", meaning: "Stage changes before committing." },
      {
        cmd: 'git commit -m "message"',
        meaning: "Record staged changes into local history with a message.",
      },
      { cmd: "git push", meaning: "Upload local commits to a remote repository." },
      {
        cmd: "git pull",
        meaning: "Download remote changes and merge into the current branch.",
      },
      {
        cmd: "git clone <url>",
        meaning: "Download a full copy of a remote repo for the first time.",
      },
      { cmd: "git branch feature-x", meaning: "Create a new branch named feature-x." },
      {
        cmd: "git checkout feature-x",
        meaning: "Switch to an existing branch (or create with -b).",
      },
      {
        cmd: "Branching purpose",
        meaning: "Work on features independently without breaking main.",
      },
    ],
  },
  {
    id: "github",
    title: "4. GitHub Collaboration",
    emoji: "🐙",
    memory: "GitHub = host + collaborate · PR = propose + review · Issues = bugs/tasks",
    items: [
      {
        cmd: "GitHub",
        meaning: "Hosts Git repositories online for collaboration.",
      },
      {
        cmd: "Pull Request (PR)",
        meaning: "Propose and review code changes before merging into main.",
      },
      {
        cmd: "Issues",
        meaning: "Track bugs, tasks, and enhancement requests.",
      },
    ],
  },
  {
    id: "maven",
    title: "5. Maven (Java Build)",
    emoji: "☕",
    memory: "pom.xml = config · mvn package = JAR/WAR · mvn clean = wipe build junk",
    items: [
      {
        cmd: "Maven role",
        meaning: "Build automation and dependency management for Java projects.",
      },
      {
        cmd: "pom.xml",
        meaning: "Project Object Model — config, dependencies, plugins.",
      },
      {
        cmd: "mvn package",
        meaning: "Compile, test, and package into a JAR or WAR.",
      },
      {
        cmd: "mvn clean",
        meaning: "Remove previously compiled files and build artifacts.",
      },
    ],
  },
  {
    id: "jenkins",
    title: "6. Jenkins (CI Automation)",
    emoji: "🔧",
    memory:
      "Freestyle = UI job · SCM = where code lives · Triggers = when to build · Post-build = after · Pipeline = job as code · Jenkinsfile + Declarative + stages",
    items: [
      {
        cmd: "Freestyle project",
        meaning: "Simple build/automation job configured in the Jenkins UI.",
      },
      {
        cmd: "Source Code Management",
        meaning: "Section where you configure the Git (or other) repository.",
      },
      {
        cmd: "Build Triggers",
        meaning: "Start the job automatically (webhook / poll SCM on push).",
      },
      {
        cmd: "Post-build Actions",
        meaning: "What happens after a build (notifications, archive, etc).",
      },
      {
        cmd: "Jenkins Pipeline",
        meaning: "Define the entire build/deploy process as code.",
      },
      {
        cmd: "Jenkinsfile",
        meaning: "File that stores the pipeline definition in the repo.",
      },
      {
        cmd: "Declarative Pipeline",
        meaning: "Simplified, structured pipeline syntax style.",
      },
      {
        cmd: "stage { ... }",
        meaning: "A distinct phase: Build, Test, Deploy, etc.",
      },
    ],
  },
  {
    id: "devops",
    title: "7. DevOps, CI/CD & Waterfall",
    emoji: "🚀",
    memory:
      "DevOps = collaborate + deliver fast · CI = merge/test often · CD = Continuous Delivery/Deployment · Waterfall = sequential, hard to change",
    items: [
      {
        cmd: "DevOps goal",
        meaning:
          "Better collaboration between Dev and Ops for faster, reliable delivery.",
      },
      {
        cmd: "CI/CD",
        meaning: "Core DevOps practice — Continuous Integration + Delivery/Deployment.",
      },
      {
        cmd: "CI (Continuous Integration)",
        meaning: "Frequently merge and test code into a shared repository.",
      },
      {
        cmd: "CD",
        meaning: "Continuous Delivery and/or Continuous Deployment.",
      },
      {
        cmd: "Waterfall",
        meaning: "Sequential phases — each must finish before the next starts.",
      },
      {
        cmd: "Waterfall drawback",
        meaning: "Hard to accommodate changes once a phase is done.",
      },
      {
        cmd: "Waterfall first phase",
        meaning: "Requirements gathering / analysis.",
      },
    ],
  },
  {
    id: "ssh-ansible",
    title: "8. SSH & Ansible",
    emoji: "🔐",
    memory:
      "SSH = secure remote login · authorized_keys = public keys on server · Ansible = config automation · inventory = hosts · playbook = YAML tasks",
    items: [
      {
        cmd: "ssh user@server",
        meaning: "Securely connect to and manage a remote server.",
      },
      {
        cmd: "~/.ssh/authorized_keys",
        meaning: "On the remote host — stores public keys for passwordless login.",
      },
      {
        cmd: "Ansible",
        meaning: "Configuration management and IT automation (agentless).",
      },
      {
        cmd: "inventory file",
        meaning: "Lists the remote servers/hosts Ansible will manage.",
      },
      {
        cmd: "playbook.yml",
        meaning: "YAML file defining automation tasks to run on managed hosts.",
      },
    ],
  },
];
