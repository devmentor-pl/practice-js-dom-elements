console.log('DOM');

const buttonSettings = {
    attr: {
        className: 'btn',
        title: 'super button'
    },
    css: {
        border: '1px solid #336699',
        padding: '5px 20px',
        color: '#444'
    },
    text: 'Click me!',
}

const btnEl = document.querySelector('.parent-for-button');
if(btnEl) {
    const newBtn = document.createElement('button');
    for(const btnKey in buttonSettings) {
        btnSettings(newBtn, btnKey, buttonSettings[btnKey]);
        // 1 option
        // if(btnKey === 'css') {
        //     for(const cssProp in buttonSettings[btnKey]) {
        //         newBtn.style[cssProp] = buttonSettings[btnKey][cssProp];
        //     }
        // }
        // if(btnKey === 'text') {
        //     newBtn.textContent = buttonSettings[btnKey];
        // }
        // if(btnKey === 'attr') {
        //     for(const attrProp in buttonSettings[btnKey]) {
        //         const attrValue = buttonSettings[btnKey][attrProp];
        //         if(attrProp === 'className') {
        //             newBtn.className = attrValue;
        //         } else {
        //             newBtn.setAttribute('title', attrValue);
        //         }
        //     }
        // }
    }
    btnEl.appendChild(newBtn);
    console.log(newBtn);
}
console.log(btnEl);

// 2 option
function btnSettings(button, key, value) {
    switch(key) {
        case 'css':
            for(const cssProp in value) {
                button.style[cssProp] = value[cssProp];
            }
        break;
        case 'text':
            button.textContent = value
        break;
        case 'attr':
            for(const attrProp in value) {
                const attrValue = value[attrProp];
                if(attrProp === 'className') {
                    button.className = attrValue;
                } else {
                    button.setAttribute('title', attrValue);
                }
            }
        break;
    }
}