document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('tabList');
    
    // 1. Busca todas as abas da janela atual
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
        tabs.forEach(tab => {
            // Não listamos a aba que você está usando agora
            if (!tab.active) {
                const div = document.createElement('div');
                div.className = 'tab-item';
                
                // 2. VErifica se a aba esta descartada
                const isDiscarded = tab.discarded; 
                const btnText = isDiscarded ? "DORMINDO" : "Standby";
                const btnClass = isDiscarded ? "btn-standby suspended" : "btn-standby";
                const btnDisabled = isDiscarded ? "disabled" : "";

                div.innerHTML = `
                    <div class="tab-info">
                        <span class="tab-title">${tab.title || 'Sem título'}</span>
                    </div>
                    <button class="${btnClass}" id="btn-${tab.id}" ${btnDisabled}>${btnText}</button>
                `;
                
                list.appendChild(div);
                
                const btn = document.getElementById(`btn-${tab.id}`);
                
                if (!isDiscarded) {
                    btn.addEventListener('click', () => {
                        chrome.tabs.discard(tab.id, () => {
                            btn.innerText = "DORMINDO";
                            btn.classList.add('suspended');
                            btn.disabled = true;
                        });
                    });
                }
            }
        });
    });
});
