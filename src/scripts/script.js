import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(TextPlugin);

const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    const tl = gsap.timeline({ paused: true });
    const originText = button.textContent ?? '';

    button.addEventListener('mouseover', () => {
        textJumble(Math.max(1, originText.length - Math.floor(Math.random() * 3)))
    });

    button.addEventListener('mouseleave', () => {
        button.textContent = originText;
    })
})

function textJumble(length) {
    let result = '';
    const characters = `!"£$%^&*()SYSTEM_+{}:@<>?,./;'[]¬¦#~ERROR`;
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
        counter += 1;
    }
    return result;
}