const prompt = require("prompt-sync")();

  async function pedirNombre(){
      let respuesta = prompt("Desea hacer una comparación Y/N: ").toLowerCase();
      if(respuesta=="N"){
        let nombre=prompt("Escribe Nombre: ").toLowerCase();
        let datos = await buscarPokemon(nombre);
        await mostrarFicha(datos);   
      } else {
        let nombre1=prompt("Escribe 1 Pokemon: ").toLowerCase();     
        let nombre2=prompt("Escribe 2 Pokemon: ").toLowerCase();        
        let nombreStat = prompt("Escribe stat: ").toLowerCase();
        await compararPokemon(nombre1,nombre2,nombreStat);      
      }
  }
  async function compararPokemon(nombre1,nombre2,nombreStat){
    let datos1 = await buscarPokemon(nombre1);
    let datos2 = await buscarPokemon(nombre2);
    if (datos1==null||datos2==null){
      console.log("No se puede comparar! Un valor en NULL");
      return       
    }
    let stat1 = obtenerStats(datos1,nombreStat);        
    let stat2 = obtenerStats(datos2,nombreStat); 
    
    if (stat1==null||stat2==null){
      console.log("No se puede comparar! Stats validos = HP,ATTACK,DEFENSE,SPECIAL-ATTACK,SPECIAL-DEFENSE,SPEED");
      return       
    }    

    if (stat1>stat2){console.log(datos1.name.toUpperCase(),"GANA");
    } else if (stat1==stat2){console.log("EMPATE");
    } else {console.log(datos2.name.toUpperCase(),"GANA");
    }
  
  }
  async function buscarPokemon(nombre) {
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
    
    if (!respuesta.ok) {
      console.log("Error:",respuesta.status);
      return null;
    }
    const datos = await respuesta.json();
    //console.log("Nombre:",datos.name.toUpperCase(),"ID:",datos.id);
    return datos;      
  }
   async function mostrarFicha(datos) {
    if(datos===null){
      console.log("No hay información para mostrar");
      return 
    }
    let tipos=[];
    for (let i = 0; i < datos.types.length; i++) {
      tipos.push(datos.types[i].type.name);
    //console.log("Tipo "+[i]+":",datos.types[i].type.name);
    //console.log(tipos);        
    };
    console.log("Nombre:",datos.name.toUpperCase());
    console.log("ID:",datos.id);
    console.log("Tipos:",tipos.join(" / "));
    console.log("Peso:",(datos.weight/10),"Kg","Altura:",(datos.height*10),"cm");
    for(let i=0;i<datos.stats.length;i++){
      console.log(datos.stats[i].stat.name +":",datos.stats[i].base_stat);
    };
    for (let i = 0; i<datos.abilities.length;i++){
      if(datos.abilities[i].is_hidden==true){
        console.log("Habilidad "+[i+1]+":",datos.abilities[i].ability.name,"(OCULTA)");    
      } else{
        console.log("Habilidad "+[i+1]+":",datos.abilities[i].ability.name);    
      }
    } 
   }
   // → ¿Por qué es util que buscarPokemon y mostrarFicha sean funciones separadas, en vez de un solo boque de codigo que haga todo junto? R→ Porque en dado caso de necesitar ajustes solo se modifica una función y la otra queda intacta.

   function obtenerStats(datos,nombreStat) {

    for(let i=0;i<datos.stats.length;i++){
      if(nombreStat==datos.stats[i].stat.name.toLowerCase()){
        let valorBase=Number(datos.stats[i].base_stat);
        //console.log(datos.stats[i].stat.name.toUpperCase(), valorBase);        
        return valorBase;
      }
    }
    return null;
   }
   
   function listaNombres(){
    let arrayPokemon =[];
    for (let i = 0 ; i < 6; i++){
      let pokemon = prompt(`Agrega ${i+1} pokemon: `).toLowerCase();
      arrayPokemon.push(pokemon);
    }
    //console.log(arrayPokemon);
    return arrayPokemon;
   }

   async function pokemonMasFuerte(arrayPokemon,mejorstat) {
    let pokemonevaluado;
    let mayorstat = -1;
    //console.log(arrayPokemon);
    for(let i = 0; i<arrayPokemon.length;i++){
      //console.log(arrayPokemon[i]);
      let datos = await buscarPokemon(arrayPokemon[i]);
      //console.log(datos.id);
      if (datos==null) continue;
      let valorstat = obtenerStats(datos,mejorstat);
      if (valorstat== null) continue;
      //console.log(valorstat);
      if (valorstat>mayorstat){
        mayorstat=valorstat;
        pokemonevaluado=datos;
      }
    }
    await mostrarFicha(pokemonevaluado);    
   }

  //pedirNombre();
   let arrayPokemon=listaNombres();
   let mejorstat = prompt("Stat a evaluar: ");
   pokemonMasFuerte(arrayPokemon,mejorstat);