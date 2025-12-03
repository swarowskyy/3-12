import { expect } from "chai";
import multiplos from '../multiplos.js';
describe('O número é multiplo de 3', ()=>{
    it('deve retornar true quando for multiplo de 3',()=>{
        //utilizando chai
        expect(multiplos(6)).to.be.true;
        expect(multiplos(30)).to.be.true;
        expect(multiplos(90)).to.be.true;
    });
    it('deve retornar false quando não for multiplo de 3',()=>{
        //utilizando chai
        expect(multiplos(4)).to.be.false;
        expect(multiplos(7)).to.be.false;
        expect(multiplos(31)).to.be.false;
    });
    }); 
