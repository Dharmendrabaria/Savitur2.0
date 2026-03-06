import { useInstallPrompt } from '../../hooks/useInstallPrompt';
import { FiDownload, FiX } from 'react-icons/fi';
import './InstallPrompt.css';

const InstallPrompt = () => {
    const { showInstallPrompt, isInstalled, handleInstall, handleDismiss } = useInstallPrompt();

    if (!showInstallPrompt || isInstalled) return null;

    return (
        <div className="install-prompt">
            <div className="install-prompt__content">
                <div className="install-prompt__icon">
                    <img src="/pwa-192x192.png" alt="Savitur App Logo" style={{ width: '100%', borderRadius: '8px' }} />
                </div>
                <div className="install-prompt__text">
                    <strong>Savitur Life Science</strong>
                    <span>Install our app for a faster, offline-ready experience</span>
                </div>
            </div>
            <div className="install-prompt__actions">
                <button onClick={handleInstall} className="btn-install">
                    <FiDownload /> Install
                </button>
                <button onClick={handleDismiss} className="btn-dismiss" aria-label="Dismiss">
                    <FiX />
                </button>
            </div>
        </div>
    );
};

export default InstallPrompt;
