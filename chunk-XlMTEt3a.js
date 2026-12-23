import{C as og,D as so,O as yD,S as ng,T as qu,_ as eE,b as jC,l as Q,p as Wu,r as Fu,t as AC,u as RC,v as eg,w as qC,y as h}from"./main-XP35KTEJ.js";var a=class{id;personnes;title;description;link;detail;tools;constructor(t,n,o,x,M,J,q){this.id=t,this.title=o,this.description=x,this.tools=q,this.personnes=n,this.link=J,this.detail=M}};var e=class{id;name;constructor(t,n){this.id=t,this.name=n}};var r=class i{Csharp=new e(0,`C#`);Monogame=new e(1,`<a href='https://monogame.net/'>Monogame</a>`);Dotnet=new e(2,`.NET`);SQL=new e(3,`SQL`);Oracle=new e(4,`Oracle`);Java=new e(5,`Java`);PHP=new e(6,`PHP`);Postegre=new e(7,`Postegre`);Web=new e(8,`Web`);Javascript=new e(9,`Javascript`);Agile=new e(10,`Agile`);Scrum=new e(11,`Scrum`);GameJam72=new e(12,`72h`);GameJam48=new e(13,`48h`);WinForms=new e(14,`<a href='https://learn.microsoft.com/fr-fr/dotnet/desktop/winforms/overview/'>WinForms</a>`);OgmoEditor=new e(15,`<a href='https://ogmo-editor-3.github.io'>Ogmo Editor</a>`);Git=new e(16,`Git`);Github=new e(17,`Github`);Gitlab=new e(18,`Gitlab`);None=new a(-1,0,`Pas de réalisation`,``,``,`exemple`,[]);realisations=[new a(0,2,`Are we there yet ?`,`Qui a dit qu'il fallait un game engine pour faire une game jam ?`,`
      <p>
      Jeux r\xE9alis\xE9 en 72h pour la
      <a href='https://itch.io/jam/mini-jam-198-speed'>Mini Jam #198</a>
      en collaboration avec <a href='https://www.rileyhodgesmusic.com/'>Riley Hodges</a>.
      <br>
      <br>
      J'ai r\xE9alis\xE9 cette game jam pour montrer qu'il \xE9tait tout \xE0 fait convenable
      d'utiliser un <strong>game framework</strong> pour participer \xE0 une gamejam.
      <br>
      <br>
      R\xE9sultat: succ\xE8s!
      <br>
      Nous avons obtenu la <a href='https://itch.io/jam/mini-jam-198-speed/rate/4048463'>#25 place</a> sur plus de 200 participants,
      avec des retours tr\xE8s positifs.
      <br>
      <br>
      Ainsi j'ai pu convaincre mes amis d'utiliser <strong>Monogame</strong>
      pour faire une game jam ensemble.
      </p>

      <div class='line'></div>

      <p>
      Durant ce d\xE9fi, j'ai appris \xE0 <strong>r\xE9aliser une conception</strong> ouverte
      \xE0 l'ajout de nouvelles fonctionnalit\xE9s. Le jeu r\xE9alis\xE9 consistait en un
      encha\xEEnement al\xE9atoire de plusieurs micro-jeux
      (<a href='https://fr.wikipedia.org/wiki/WarioWare,_Inc._:_Mega_Mini-Jeux#Syst%C3%A8me_de_jeu'>warioware-like</a>). J'ai donc d\xFB rendre facile
      l'impl\xE9mentation de nouveaux micro-jeux.
      <br>
      <br>
      J'ai appris \xE0 <strong>communiquer avec un non-d\xE9veloppeur</strong>.
      <br>
      <a href='https://www.rileyhodgesmusic.com/'>Riley</a> s'occupait du sound design.
      Mais dans ce genre de jeu, la musique se joue en rythme avec les micro-jeux et s'acc\xE9l\xE8re.
      <br>
      Pour communiquer, j'utilise des diagrammes comme j'aime toujours faire.
      
      </p>
      <img src='images/timeline.png' />
      `,`https://mokotems.itch.io/arewethereyet`,[this.Csharp,this.Monogame,this.GameJam72]),new a(1,3,`Animo`,`Platformer Metroidvania`,`
      <p>
      Jeux de platforme/aventure que je d\xE9veloppe avec des amis.
      <br>
      Le d\xE9veloppement est encore en cours, nous n'avons pas
      encore d\xE9cid\xE9 de ce que sera le jeu final.
      <br>
      <br>
      J'ai impl\xE9ment\xE9 toutes les fonctionnalit\xE9s n\xE9cessaires
      pour r\xE9aliser ce genre de jeu.
      <ul>
      <li>platforming</li>
      <li>ennemies</li>
      <li>dialogues</li>
      <li>cin\xE9matiques</li>
      <li>sauvegarde</li>
      <li>menus</li>
      </ul>
      J'ai commenc\xE9 ce projet seul et t\xF4t dans mon
      apprentissage. J'ai donc d\xFB <strong>refactoriser</strong>
      une relativement grande base de code en utilisant
      \xE0 la fois mon exp\xE9rience et les notions vues
      dans ma formation de BUT.
      <br>
      En particulier, j'ai compris les cons\xE9quences d\xE9vastatrices
      du singleton pattern.
      </p>
      
      <div class="line"></div>
      
      <p>
      Dans le d\xE9vloppement de jeux vid\xE9os, j'ai appris \xE0
      utiliser des machines \xE0 \xE9tat
      (<a href='https://en.wikipedia.org/wiki/Finite-state_machine'>finite-state machine</a>).
      C'est pour moi la princpale voire seule notion \xE0 conna\xEEtre
      pour d\xE9velopper un \xE9l\xE9ment d'action.
      <br>
      <br>
      Voici par exemple comment j'ai utilis\xE9 une machine \xE0 \xE9tat pour
      r\xE9aliser des boites de dialogues.
      </p>

      <img src='images/stateMachine.png' />
      <video src='videos/dialogueShowcase.mp4'></video>

      
      
      <div class="line"></div>
      <p>
      Mes amis participent au game-design ou au d\xE9veloppement.
      <br>
      J'ai donc appris \xE0 <strong>communiquer</strong> en
      utilisant \xE0 la fois mon exp\xE9rience et ma formation
      de BUT.
      <br>
      <br>
      Voici des diagrammes qui repr\xE9sentent les bo\xEEtes
      de dialogues que nous avons utilis\xE9s.
      </p>
      <img src="images/diagramme.png" />


      `,``,[this.Csharp,this.Monogame,this.WinForms,this.OgmoEditor,this.Git,this.Github]),new a(2,5,`Répondre à un client`,`Application de la méthode Agile.`,`
      <p>
      Dans le cadre de ma formation de <strong>BUT informatique</strong>,
      <br>
      dans une \xE9quipe de 5 d\xE9veloppeurs, nous avons
      appliqu\xE9 la m\xE9thode Agile pour r\xE9pondre aux besoins
      d'un client.
      </p>

      <div class='line'></div>

      <p>
      J'ai appris \xE0 <strong>collaborer</strong> dans une petite
      \xE9quipe de d\xE9veloppement.
      <br>
      <br>
      Notre principale difficult\xE9 a \xE9t\xE9 que, par
      contrainte technique, nous n'avions pas le droit
      d'utiliser un framework.
      <br>
      En cons\xE9quence, il a fallu beaucoup de temps pour
      que les membres de l'\xE9quipe se familiarisent avec la base
      de code.
      <br>
      <br>
      J'ai appris \xE0 utiliser la structure <strong>Mod\xE8le Vue Contr\xF4leur</strong>.
      <br>
      <br>
      J'ai appris \xE0 <strong>r\xE9aliser une conception</strong> et \xE0 discuter des
      avantages et d\xE9fauts de solutions.
      <br>
      <br>
      J'ai appris \xE0 mod\xE9liser et optimiser une base de donn\xE9es.
      <br>
      </p>
      <img src="images/bdd.png" />

      `,``,[this.Web,this.PHP,this.Javascript,this.Postegre,this.SQL,this.Agile,this.Scrum,this.Git,this.Gitlab]),new a(3,4,`Micro jam`,`à venir`,``,`https://itch.io/jam/micro-jam-072`,[this.Csharp,this.Monogame,this.GameJam48,this.Git,this.Github])];constructor(){}static ɵfac=function(n){return new(n||i)};static ɵprov=Q({token:i,factory:i.ɵfac})};var C=(i,t)=>t.id;function G(i,t){if(i&1&&eg(0,`span`,1),i&2){let n=t.$implicit;ng(`innerHTML`,n.name,yD)}}var j=class i{reals=h(r);id=so.required();realisation;constructor(){this.realisation=this.reals.None}ngOnInit(){this.realisation=this.reals.realisations[this.id()]}static ɵfac=function(n){return new(n||i)};static ɵcmp=Fu({type:i,selectors:[[`app-tags`]],inputs:{id:[1,`id`]},features:[qC([r])],decls:6,vars:1,consts:[[1,`vrac`],[3,`innerHTML`],[`src`,`images/personne.png`]],template:function(n,o){n&1&&(qu(0,`div`,0),RC(1,G,1,1,`span`,1,C),qu(3,`span`),eg(4,`img`,2),jC(5),Wu()()),n&2&&(eE(),AC(o.realisation.tools),eE(4),og(o.realisation.personnes))},styles:[`span[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{max-width:16px;max-height:16px;margin:0 4px 0 0;padding:0}.vrac[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin:4px 4px 0;border-style:solid;padding:2px 12px;border-radius:9999px}.vrac[_ngcontent-%COMP%]{vertical-align:bottom;display:flex;flex-wrap:wrap}`]})};export{r as n,j as t};