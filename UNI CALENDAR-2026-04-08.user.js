// ==UserScript==
// @name         UNI CALENDAR
// @namespace    http://tampermonkey.net/
// @version      2026-04-08
// @description  try to take over the world!
// @author       Martin Zmítko
// @match        https://uuapp.plus4u.net/uu-myterritory-maing01/3fc3d44b0f934134b07c3961e591f55e/userGate/calendar
// @icon         https://www.google.com/s2/favicons?sz=64&domain=plus4u.net
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const rules = {
        //optional
        'uuCloud Operations provozní porada':'#c7c7c7',
        //MNG/important/MY
        'PSO MNG Synchro Call': '#ff0000',
        'PSO Porada Streamu': '#90ee90',
        'SO Sync call M+R':'#90ee90',
        'PSO Technology 1:1':'#90ee90',
        'AU Architects Sync':'#90ee90',
        'AU v PSO':'#90ee90',
        //SYNCS STREAMS/OUTER UNITS
        'PSO x PSC Operations Monthly Review':'#C3B1E1',
        'PSO x PSG Operations Monthly Review':'#C3B1E1',
        'PSO x PSD Operations Monthly Review':'#C3B1E1',
        'PSO x PSS Operations Monthly Review':'#C3B1E1',
        //DIVISIONS
        'AU/UEP':'#90eeeb',
        'VSH':'#90eeeb',
        'Energy Cloud - KT':'#90eeeb',
        'SP73 Synchro (Architecture)':'#90eeeb',
        //technical
        'Product Hub Technology':'#d69172',
        'USY ukázky z projektů':'#d69172',
        'ZBX 7 architecture':'#d69172',
        'Operations Architecture Sync':'#d69172',
    };

    function highlightDiv(el, color) {
        if (!el.dataset.highlighted) {
            el.style.backgroundColor = color;
            el.style.color = 'black';
            el.dataset.highlighted = 'true';
        }
    }

    function scanDivs() {
        Object.entries(rules).forEach(([title, color]) => {
            document.querySelectorAll('div[title]').forEach(el => {
                if (el.title.includes(title)) {
                    highlightDiv(el, color);
                }
            });
        });
    }

    // spustíme ihned pro již existující divy
    scanDivs();

    // sledujeme DOM a aplikujeme highlight na nové divy
    const observer = new MutationObserver(scanDivs);
    observer.observe(document.body, { childList: true, subtree: true });

})();
