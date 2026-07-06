async function pokedex() {
  const respuesta=await fetch("https://pokeapi.co/api/v2/pokemon/bulbasaur");
  const datos = await respuesta.json();
  //console.log(respuesta);
  //console.log(datos.name,datos.id,datos.height,datos.weight,datos.types,datos.stats,datos.abilities);
  console.log("Nombre:",datos.name);
  console.log("Id:",datos.id);
  console.log("Altura:",datos.height,"Decímetros");
  console.log("Peso:",datos.weight,"Hectogramos");
  for (let i = 0; i < datos.types.length; i++) {
    console.log("Tipo "+[i]+":",datos.types[i].type.name);    
  };
  for (let i = 0; i<datos.stats.length;i++){
    console.log(datos.stats[i].stat.name +":",datos.stats[i].base_stat);    
  }
  for (let i = 0; i<datos.abilities.length;i++){
    console.log("Habilidad "+[i]+":",datos.abilities[i].ability.name);    
  }
}
pokedex();