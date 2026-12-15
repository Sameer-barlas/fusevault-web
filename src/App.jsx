import { useState } from 'react';

const GITHUB_REPO_URL = 'https://github.com/Sameer-barlas/fusevault-setup';
const GITHUB_FOLDER_URL = `${GITHUB_REPO_URL}/tree/main/fuseVault`;
const DOWNLOAD_ZIP_URL = `${GITHUB_REPO_URL}/archive/refs/heads/main.zip`;

const FEATURES = [
  {
    icon: '🕒',
    title: 'Automatic Version History',
    description:
      'Captures a SHA-256 deduplicated version before writes, truncates, or overwrites across nano, vim, Mousepad, and LibreOffice—with instant diff and restore.',
  },
  {
    icon: '🗑️',
    title: 'Smart Recycle Bin',
    description:
      'Intercepts file and folder deletions into a safe recycle bin instead of permanent unlink, preserving full directory structure for one-click recovery.',
  },
  {
    icon: '📸',
    title: 'Point-in-Time Snapshots',
    description:
      'Create full-vault or folder-scoped snapshots in seconds. Rollbacks automatically take a safety snapshot first so you can never lose your current state.',
  },
  {
    icon: '🛡️',
    title: 'Ransomware Guard',
    description:
      'Monitors destructive operations by process group. If a script or program modifies or deletes too many files rapidly, FuseVault blocks it and lets you restore.',
  },
  {
    icon: '📁',
    title: 'Protected User Folders',
    description:
      'Protect Desktop, Downloads, Documents, Pictures, Music, Videos, or custom folders with one click—every Linux app gets automatic protection transparently.',
  },
  {
    icon: '🧹',
    title: 'Cleanup & Health Check',
    description:
      'Find byte-verified exact duplicates, trim old history safely, and verify file integrity with journaled crash recovery after unexpected power loss.',
  },
];

const SETUP_COMMAND = `unzip fusevault-setup-main.zip
cd fusevault-setup-main/fuseVault
bash FuseVault-Setup.run`;

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SETUP_COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" className="brand">
            <span className="brand-icon">FV</span>
            <span>FuseVault</span>
          </a>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#setup">Quick Setup</a>
            <a href={GITHUB_FOLDER_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={DOWNLOAD_ZIP_URL} className="nav-cta">
              Download ZIP
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <div className="badge">
              <span className="badge-dot" />
              Kali Linux 64-bit • FUSE3 + Qt 6 • Offline Ready
            </div>

            <h1>
              Your Linux Folders, <br />
              <span className="gradient-text">Protected by Default.</span>
            </h1>

            <p>
              FuseVault combines a high-performance C++ FUSE3 filesystem engine with a native Qt 6
              desktop explorer. Get automatic version history, a safe recycle bin, instant
              snapshots, and ransomware protection for every app you use.
            </p>

            <div className="hero-actions">
              <a href={DOWNLOAD_ZIP_URL} className="btn-primary">
                <span>⬇</span>
                <span>Download FuseVault (.zip)</span>
              </a>
              <a
                href={GITHUB_FOLDER_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <span>View fuseVault Folder on GitHub</span>
              </a>
            </div>

            <div className="hero-meta">
              Includes <code>FuseVault-Setup.run</code>, offline <code>.deb</code> package,{' '}
              <code>uninstall.sh</code>, and <code>README.txt</code>
            </div>

            <div className="highlights">
              <div className="highlight-card">
                <strong>Zero-Config Protection</strong>
                <span>Works with nano, vim, Thunar, Mousepad, and any Linux app.</span>
              </div>
              <div className="highlight-card">
                <strong>Offline USB Installer</strong>
                <span>Self-contained setup script with safe apt simulation checks.</span>
              </div>
              <div className="highlight-card">
                <strong>Crash-Safe Journal</strong>
                <span>SQLite WAL + write-ahead intent journal keeps history intact.</span>
              </div>
              <div className="highlight-card">
                <strong>Clean Uninstall</strong>
                <span>Restores protected folders &amp; keeps your data untouched.</span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Everything Built Into One Vault</h2>
              <p>
                Designed from the ground up in C++17, FUSE3, OpenSSL SHA-256, and Qt 6 to protect
                your files without slowing down your workflow.
              </p>
            </div>

            <div className="features-grid">
              {FEATURES.map((item) => (
                <article key={item.title} className="feature-card">
                  <div className="feature-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="setup" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Install in 3 Simple Steps</h2>
              <p>
                Download the ZIP archive from GitHub, extract the <code>fuseVault</code> folder,
                and run the installer as your normal user.
              </p>
            </div>

            <div className="setup-box">
              <div className="steps">
                <div className="step">
                  <div className="step-num">1</div>
                  <div>
                    <h4>Download &amp; Extract the ZIP</h4>
                    <p>
                      Click <strong>Download FuseVault (.zip)</strong> above and unzip the archive
                      to get the <code>fuseVault/</code> setup folder.
                    </p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-num">2</div>
                  <div>
                    <h4>Run the Setup Script</h4>
                    <p>
                      Run <code>bash FuseVault-Setup.run</code> as your normal user (do not use{' '}
                      <code>sudo bash</code>). It checks Kali compatibility and sets up the
                      systemd user service.
                    </p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-num">3</div>
                  <div>
                    <h4>Start Protecting Your Folders</h4>
                    <p>
                      Launch <strong>FuseVault</strong> from your desktop icon or application menu
                      and choose which personal folders to protect.
                    </p>
                  </div>
                </div>
              </div>

              <div className="terminal-card">
                <div className="terminal-top">
                  <div className="dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span>bash — Kali Linux 64-bit</span>
                  <button type="button" className="copy-btn" onClick={handleCopy}>
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <pre className="terminal-body">
                  <code>
                    <span className="cmd-comment"># Extract and install FuseVault</span>
                    {'\n'}
                    <span className="cmd-line">{SETUP_COMMAND}</span>
                    {'\n\n'}
                    <span className="cmd-comment"># Safe uninstall (keeps your data)</span>
                    {'\n'}
                    <span className="cmd-line">bash uninstall.sh --export ~/FuseVault-Export</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            FuseVault — Target: Kali Linux 64-bit (Xfce) •{' '}
            <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
              GitHub Setup Repo
            </a>{' '}
            •{' '}
            <a href={DOWNLOAD_ZIP_URL}>Direct ZIP Download</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
