import { expect } from "chai";
import maiorDeIdade from '../multiplos.js';
describe('O número é multiplo de 3', ()=>{
    it('deve retornar true quando for multiplo de 3',()=>{
        //utilizando chai
        expect(maiorDeIdade(6)).to.be.true;
        expect(maiorDeIdade(30)).to.be.true;
        expect(maiorDeIdade(90)).to.be.true;
    });
    it('deve retornar false quando não for multiplo de 3',()=>{
        //utilizando chai
        expect(maiorDeIdade(2)).to.be.false;
        expect(maiorDeIdade(7)).to.be.false;
        expect(maiorDeIdade(31)).to.be.false;
    });
    }); 
