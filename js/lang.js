function setLang(lang) {
  localStorage.setItem("lang", lang);
  location.reload();
}

// Translation
const translations = {

  /* PORTUGUÊS */
  pt: {
    title: "Evil Dead Tips",
    back: "Voltar",
    strengths: "Pontos Fortes",
    stats: "Estatísticas",
    damage: "Dano",
    speed: "Velocidade",
    abilities: "Habilidades",
    weapons: "Armas",
    melee: "Corpo a Corpo",
    ranged: "Longo Alcance",
    subtitle: "Dicas e Estratégias",
    survivors: "Sobreviventes",
    demons: "Demônios",
    classes: "Classes",
    characters: "Personagens",
    leader: "Líder",
    warrior: "Guerreiro",
    hunter: "Caçador",
    support: "Suporte",
    exclusive: "Exclusivo",
    voice_lines: "Fala dos Personagens",
    unreleased: "Não-lançado",
    nodescription: "Sem Descrição.",
    crates: "Caixas",

    /* Personagens */
    lash: "Ash (Líder)",
    wash: "Ash (Guerreiro)",
    hash: "Ash (Caçador)",
    sash: "Ash (Suporte)",
    eligos: "Eligos - Marionetista",
    puppeteer: "Marionetista",
    necromancer: "Necromante",
    warlord: "Senhor da Guerra",
    plaguebringer: "Portador da Peste",
    schemer: "Intrigante",
    evilash: "Ash Maligno",
    witch: "Bruxa",
    blacksmith: "Ferreiro",

    /* Armas */
    TypesOfAmmunition: "Tipos de Munição",
    TypesOfMeleeWeapons: "Tipos de Arma Corpo-a-Corpo",
    HandGunAmmo: "Munição de Armas Curtas",
    LongGunAmmo: "Munição de Armas Longas",
    SpecialGunAmmo: "Munição de Armas Especiais",
    Onehandedmeleeweapons: "Armas Corpo-a-Corpo de Duas Mãos",
    Twohandedmeleeweapons: "Armas Corpo-a-Corpo de Uma Mão",
    BluntWeapons: "Armas Contundentes",
    SharpWeapons: "Armas Cortantes",
    WeaponMastery: "Maestria de Arma",

    Dismemberment: "Desmembramento",
    Balancebar: "Barra de equilíbrio",
    Reloadtime: "Tempo de recarga",
    Range: "Alcance",
    Damage: "Dano",
    AmmoCapacity: "Capacidade de munição",
    RateOfFire: "Frequência de disparos",
    AttackSpeed: "Velocidade de Ataque",
    AmountConvertedToBleedingDamage: "Valor Convertido em Dano de Sangramento",
    BleedingDuration: "Duração do Sangramento",
    FearThreshold: "Limiar do Medo",
    MaximumDamage: "Dano Máximo",
    FearIncreasePerSecond: "Aumento do Medo Por Segundo",
    FearReductionPerKill: "Redução do Medo Por Morte",
    MeleeDamage: "Dano Corpo a Corpo",
    NoMastery: "Este personagem não possui maestria de arma.",

      /* Melee */
      chainsaw: "Motoserra",
      handaxe: "Machadinha",
      scythe: "Foice",
      huntingknife: "Faca de Caça",
      bat: "Taco de Pregos",
      lumberjackaxe: "Machado de Lenhador",
      sledgehammer: "Marreta",
      meatcleaver: "Cutelo",
      spear: "Lança Improvisada",
      meathammer: "Martelo de Carne",
      machete: "Facão",
      pickaxe: "Picareta",
      shovel: "Pá",
      sword: "Espada",
      arthursword: "Espada Lendária de Arthur",
      tranquilizer: "Seringa",
      pipe: "Cano",
      mace: "Maça",
      quarterstaff: "Cajado",
      fist: "Punho",
      powerglove: "Luva Poderosa",

      /* Ranged */
      crossbow: "Besta",
      explosivecrossbow: "Besta Explosiva",
      repeatingcrossbow: "Besta Repetidora",
      singleshotgun: "Bacamarte",
      grenadelauncher: "Lança-granadas",
      handgun: "Pistola",
      revolver: "Revolver",
      shotgun: "Escopeta",
      huntingrifle: "Rifle de Caça",
      leveractionrifle: "Rifle de Ação de Alavanca",
      longstick: "Cano Duplo",
      boomstick: "Pau de Fogo",
      nailgun: "Pistola de Prego",
      submachinegun: "Sub-metralhadora",
      sawgun: "Retalhadora",
      minigun: "Minigun",
      harpoon: "Lançador de Arpão",
      flamethrower: "Lança-chamas",

      /* Melee Desc */
      machetedesc: "Esta lâmina bem equilibrada oferece velocidade, dano e capacidade de desmembramento superiores. Cortante. Uma mão.",
      sledgehammerdesc: "Esta arma corpo-a-corpo gigantesca é tão lenta quanto destrutiva. Contundente. Duas mãos.",
      shoveldesc: "Não é rápido, mas nada bate como uma pá. Contundente. Duas mãos.",
      chainsawdesc: "Esta arma só pode ser usada pelo Ash de Evil Dead II, pelo Ash de Army of Darkness e pelo Ash de Ash vs. Evil Dead. Ela corta as Deadites com facilidade. Cortante. Uma mão.",
      lumberjackaxedesc: "Se você precisa de uma arma que cause muito dano e desmembramento, mas que não seja particularmente rápida, esta é a ideal para você. Cortante. Duas mãos.",
      knifedesc: "Esta arma compensa seu curto alcance com sua alta velocidade de ataque. Cortante. Uma mão.",
      sworddesc: "Esta arma nobre não é rápida, mas tem um golpe amplo e desmembra como só um sabre é capaz. Cortante. Duas mãos.",
      batdesc: "Claro, é lenta, mas essa arma causa muito dano e reduz a barra de equilíbrio dos inimigos com uma pancada forte na cabeça. Contundente. Duas mãos.",
      pickaxedesc: "Esta ferramenta de mineração possui estatísticas bem equilibradas e é particularmente útil para escavar cérebros de Deadites. Contundente. Uma mão.",
      meathammerdesc: "Tem dano e velocidade medianos, mas desencadeia ataques especiais com toda a força. Contundente. Uma mão.",
      meatcleaverdesc: "O que falta a esta arma em alcance, ela compensa com velocidade e capacidade de desmembramento. Cortante. Uma mão.",
      handaxedesc: "Esta arma oferece um equilíbrio entre dano, velocidade de ataque e desmembramento. Cortante. Uma mão.",
      speardesc: "Esta arma cortante e perfurante tem um alcance considerável. Cortante. Duas mãos.",
      tranquilizerdesc: "Você vai ter que chegar bem perto e pessoal para usar as seringas, mas um ataque com essas duas garotas más empunhadas causa um dano significativo na barra de equilíbrio de qualquer unidade maligna. Contundente. Duas mãos.",
      macedesc: "Esta arma é lenta, mas poderosa, perfeita para dar uma surra nas Deadites. Contundente. Uma mão.",
      pipedesc: "Este pedaço de metal abriga uma variante totalmente nova de tétano. Contundente. Duas mãos.",
      quarterstaffdesc: "Um clássico do design. A humilde vara resolve disputas desde o início dos tempos. Contundente. Duas mãos.",
      scythedesc: "Aja como a Morte e mande esses deadites para o além. Cortante. Duas mãos.",
      arthursworddesc: "O escudeiro de Lord Arthur tinha o trabalho mais tranquilo do Castelo de Kandar. Ele tinha UMA única tarefa: não perder a espada lendária. Esta geração não tem ética de trabalho.",
      arthur_mission: "Disponível apenas na Missão 5 “O Retorno do Rei”.",

      /* Ranged Desc */
      crossbowdesc: "Essa arma extremamente poderosa é dolorosamente lenta para recarregar, então faça com que cada tiro valha a pena.",
      repeatingcrossbowdesc: "Esta besta foi modificada para aumentar sua capacidade de munição e frequência de tiro. Certifique-se de que seu inimigo entenda a lição — repetidamente, em rápida sucessão.",
      explosivecrossbowdesc: "A recarga é lenta, mas a explosão vale a pena esperar.",
      handgundesc: "A pistola é uma arma de longo alcance versátil que dá conta do recado.",
      nailgundesc: "Tem uma frequência de tiro rápida e grande capacidade de munição, mas causa pouco dano.",
      boomstickdesc: "Mortal a curta distância, esta arma é a favorita de Ash por um motivo.",
      sawgundesc: "É uma arma que dispara lâminas de serra e uma máquina de desmembramento.",
      huntingrifledesc: "Mortal e precisa, o rifle de caça é perfeito para abates a longa distância.",
      submachinegundesc: "Altamente eficaz a curta e média distância, esta beleza certamente atende a muitos requisitos.",
      singleshotgundesc: "Claro, ela demora para recarregar e não tem o melhor alcance, mas tem um impacto e tanto a curta distância e faz você parecer um pirata.",
      revolverdesc: "É muito eficaz a curta distância contra um único alvo.",
      leveractionrifledesc: "Tem uma frequência de tiro e uma capacidade de munição razoáveis. Além disso, os cowboys usavam esse rifle. Quem não gostaria de atirar nas Deadites como um cowboy?",
      grenadelauncherdesc: "É hora de Travar, Carregar e KABOOOM nessas Deadites!",
      shotgundesc: "A escopeta dispara uma rajada de curto alcance capaz de derrubar vários inimigos de uma só vez.",
      minigundesc: "Puxe o gatilho, sinta a força, mande-os de volta para o inferno.",
      harpoondesc: "Originalmente concebida para caçar criaturas marinhas, essa arma é ainda mais eficaz para empalar Deadites.",
      
        /* minigun voice lines*/
        minigunvc1: " Essas coisas são perigosas",
        minigunvc2: " Yeah, quer mais um pouco?",
        minigunvc3: " Coma chumbo.",
        minigunvc4: " Hum. Pesado.",
        minigunvc5: " Ei, bebê!",

        /* harpoon voice lines */
        harpoonvc1: " Empalamento à distância! Brilhante!",
        harpoonvc2: " Mal em um espeto.",
        harpoonvc3: " O míssil com farpas acerta o alvo!",
        harpoonvc4: " No espeto!",
        harpoonvc5: " Espetadinho!",
        harpoonvc6: " Shish kabob.",
        harpoonvc7: " Se você me irritar, vai levar arpão.",
        harpoonvc8: " Nós estamos caçando baleia?",
        harpoonvc9: " Arpoar Deadite com arpão cruzado riscado da minha lista de desejos.",
    
        /* flamethrower voice lines */
        flamethrowervc1: " Um lançador de fogo -- meus homens precisam de um!",
        flamethrowervc2: " Exatamente o que eu sempre quis!",
        flamethrowervc3: " Às vezes os sonhos se realizam.",
        flamethrowervc4: " Torradinho!",
        flamethrowervc5: " Sempre quis experimentar um desses.",
        flamethrowervc6: " Ah, que tal extra crocante?",
        flamethrowervc7: " Pra onde você vai, melhor já estar pegando fogo. Queime, demônio!",
        flamethrowervc8: " Desculpa cara, você tá queimado.",
        flamethrowervc9: " Provedor da sensação de queimadura.",
      
    /* Classes */
    leaderdesc: "Os Líderes possuem auras específicas que melhoram suas estatísticas e as dos Sobreviventes próximos. Eles também são mais resistentes ao medo.",
    warriordesc: "Os Guerreiros têm mais vida e causam mais dano corpo a corpo.",
    hunterdesc: "Os Caçadores causam mais dano com armas de longo alcance, podem carregar mais munição e têm um consumo de stamina mais lento.",
    supportdesc: "Os Sobreviventes da classe Suporte começam com um Refrigerante Shemp's e um amuleto, e podem carregar mais Shemp's e amuletos. Se Shemp's ou amuletos forem usados, os Sobreviventes dentro da sua aura também ganham os efeitos positivos.",

    /* Perfil dos personagens */
    attributes: "Atributos",
    defense: "Defesa",
    melee: "Armas corpo-a-corpo",
    range: "Armas de longo alcance",
    support2: "Assistência à equipe",

    /* Habilidades */
    abilities: "Habilidades",
    specialabilities: "Habilidades Especiais",
    showabilities: "Mostrar Habilidades",
    showprofile: "Mostrar Perfil",
    duration: "Duração",
    cooldown: "Tempo de recarga",
    dismembermentdamage: "Dano de desmembramento",
    balancebardamage: "Dano a barra de equilíbrio",
    ReloadSpeedIncrease: "Aumento da velocidade de recarga",
    FearReductionSpeed: "Velocidade de Redução do Medo",
    PossessionCostIncrease: "Aumento do Custo de Possessão",
    DamageReduction: "Redução de Danos",
    EffectDuration: "Duração do Efeito",
    AuraEffectRange: "Alcance do Efeito de Aura",
    InfernalEnergyReductionPerHit: "Redução de Energia Infernal Por Golpe",
    InfernalEnergyCost: "Custo da Energia Infernal",
    FearReduction: "Redução de Medo",
    ExtraDuration: "Duração Extra",
    DamageIncrease: "Aumento de Dano",
    HealthRestored: "Saúde Recuperada",
    ExplosionDamage: "Dano de Explosão",
    ShieldBarRestored: "Barra de Escudo Restaurada",
    DamageRestoredAsHealth: "Dano Restaurado Como Saúde",
    InfernalEnergyReduction: "Redução da Energia Infernal",
    batterylife: "Duração da Bateria",
    ImpactRadius: "Raio de Impacto",
    DamageDealtToNearbyEnemies: "Dano Causado a Inimigos Próximos",
    ExtraAmulets: "Amuletos Extras",
    MaximumAmuletsIncrease: "Aumento do Máximo de Amuletos",
    TeammatesShieldBarRestored: "Barra de Escudo dos Companheiros de Equipe Restaurada",
    BlastRadius: "Raio de Explosão",
    BalanceBarDamage: "Dano à Barra de Equilíbrio",
    FearResistance: "Resistência ao Medo",
    AuraEffectsImprovement: "Melhoria nos Efeitos de Aura",
    BalanceBarDamageToEliteUnits: "Dano Causado a Barra de Equilibrio das Unidades de Elite",
    BalanceBarDamageToBossUnits: "Dano Causado a Barra de Equilibro das Unidades Chefes",
    MaximumCharge: "Carga Máxima",
    MaximumDamage: "Dano Máximo",
    MaxHealthRestored: "Saúde Máxima Restaurada",
    MaxStaminaRegeneration: "Regeneração Máxima de Stamina",
    MaxCooldownReduction: "Redução Máxima do Tempo de Recarga",
    MaxDamageReduction: "Redução Máxima de Dano",
    ResistanceToPossession: "Resistência à Possessão",
    InfernalEnergyPerSecond: "Energia Infernal Por Segundo",
    DamageTakenFromPossession: "Dano Recebido Por Possessão",
    HealthRegenerationThreshold: "Limite de Regeneração de Saúde",
    ExtraDamage: "Dano Extra",
    MaxQuickStudyBoosts: "Máximo de Impulsos de Estudo Rápido",
    AuraRange: "Alcance de Aura",
    AuraEffect: "Efeito de Aura",
    FearReductionPerLeader: "Redução de Medo Por Líder",
    MeleeDamagePerWarrior: "Dano Corpo a Corpo Por Guerreiro",
    RangedDamagePerHunter: "Dano à Distância Por Caçador",
    CooldownSpeedIncreasePerSupport: "Aumento de Velocidade de Cooldown Por Suporte",
    DamageReductionPerFamilyMember: "Redução de Dano Por Membro da Família",
    HealingIncreasePerNonFamilyMember: "Aumento de Cura Por Membro Não-Família",
    MaximumAmuletsIncrease: "Aumento Máximo de Amuletos",
    MaximumShempsIncrease: "Aumento Máximo de Shemps",
    MaximumMatchsticksIncrease: "Aumento Máximo de Fósforo",
    MaximumAmmoIncrease: "Aumento Máximo de Munição",
    ExtraMetalScraps: "Sucatas de Metal Extras",
    DismembermentDamage: "Dano de Desmembramento",
    MaximumHealth: "Saúde Máxima",
    ChanceAnAmuletDoenstBreak: "Chance de Amuleto Não Quebrar",
    DamageReflected: "Dano Refletido",
    HealthAndShieldBarLengthIncrease: "Aumento da Saúde e do Comprimento da Barra de Escudo",
    HealingPerSecond: "Cura Por Segundo",
    TeammatesFearReduction: "Redução de Medo de Companheiros de Equipe",
    TeammatesHealthRecovered: "Saúde dos Companheiros de Equipe Recuperada",
    RangedDamageAsBleed: "Dano de Longo Alcance Como Sangramento",
    BleedingDuration: "Duração de Sangramento",
    WeaponDamagePerSecond: "Dano de Arma Por Segundo",
    MaxBattleFrenzyBoosts: "Aumento de Frenesi de Batalha Máxima",
    ExtraDamagePerSecond: "Dano Extra Por Segundo",
    DamagePerConsecutiveHit: "Dano Por Acerto Consecutivo",

    /* Ed */
    EdAbilityDescription: "Quando ativada, essa habilidade permite o uso de uma lanterna especial que te ajuda a detectar e desarmar temporariamente armadilhas demoníacas.",
    edab1: "Luz Perene",
    edab2: "Maestria de Armas: Bestas",
    edab3: "O Colecionador",
    edabdc1: "Aumenta a duração da bateria da sua lanterna",
    edabdc2: "As bestas têm uma velocidade de recarga mais rápida e causam mais danos à saúde, à barra de equilíbrio e desmembramento",
    edabdc3: "Aumenta a chance de os inimigos derrotados deixarem cair itens; também aumenta a chance de encontrar itens de maior raridade",
    
    edspecialtitle1: "É UMA ARMADILHA",
    edspecialtitle2: "LUZ PERENE",
    edspecialtitle3: "MAESTRIA DE ARMA: BESTAS",
    edspecialtitle4: "O COLECIONADOR",
    edspecialhability1: "Quando ativada, essa habilidade permite o uso de uma lanterna especial que te ajuda a detectar e desarmar temporariamente armadilhas demoníacas.",
    edspecialhability2: "Aumenta a duração da bateria da sua lanterna.",
    edspecialhability3: "As bestas têm uma velocidade de recarga mais rápida e causam mais dano à saúde, à barra de equilíbrio e de desmembramento.",
    edspecialhability4: "Aumenta a chance de os inimigos derrotados deixarem cair itens; também aumenta a chance de encontrar caixas de maior raridade.",

    /* Mia */
    MiaAbilityDescription: "Quando ativada, Mia não pode ser possuída, mas seu nível de medo aumenta e não pode ser reduzido. No entanto, quando a habilidade é desativada, seu nível de medo diminui de acordo com o número de unidades malignas que ela matou enquanto a habilidade estava ativa.",
    miaab1: "O Medo Leva à Raiva",
    miaab2: "Chuva de Sangue",
    miaab3: "Maestria de Arma: Facão",
    miaabdc1: "Quando o nível de medo de Mia atinge um determinado limite, seu potencial de dano aumenta à medida que o medo cresce. Quanto mais assustada ela fica, mais dano causa.",
    miaabdc2: "Uma porcentagem do dano de ataque pesado de Mia é convertida em dano de sangramento prolongado.",
    miaabdc3: "O Facão tem uma velocidade de ataque maior e aumenta o dano à saúde, à barra de equilíbrio e de desmembramento.",
    miaspecialhability1: "Quando ativada, Mia não pode ser possuída, mas seu nível de medo aumenta e não pode ser reduzido. No entanto, quando a habilidade é desativada, seu nível de medo diminui de acordo com o número de unidades malignas que ela matou enquanto a habilidade estava ativa.",
    miaspecialhability2: "Quando o nível de medo de Mia atinge um determinado limite, seu potencial de dano aumenta à medida que o medo cresce. Quanto mais assustada ela fica, mais dano causa.",
    miaspecialhability3: "Uma porcentagem do dano de ataque pesado de Mia é convertida em dano de sangramento prolongado.",
    miaspecialhability4: "O Facão tem uma velocidade de ataque maior e aumenta o dano à saúde, à barra de equilíbrio e de desmembramento.",
    miaspecialtitle1: "Incontrolável",
    miaspecialtitle2: "O Medo Leva à Raiva",
    miaspecialtitle3: "Chuva de Sangue",
    miaspecialtitle4: "Maestria de Arma: Facão",

    /* David */
    DavidAbilityDescription: "Reduz o medo em você e em quaisquer companheiros de equipe que estejam dentro da aura da chama. As unidades malignas dentro da aura precisam de uma quantidade maior de Energia Infernal para serem possuídas.",
    davidab1: "Estouro de Refrigerante",
    davidab2: "Maestria de Armas: Pistola de Pregos",
    davidab3: "Farol Turbinado",
    davidabdc1: "Quando David bebe um Shemp's, ele e todos os Sobreviventes próximos recebem menos dano por um tempo limitado.",
    davidabdc2: "A pistola de pregos têm uma velocidade de recarga mais rápida e causa mais danos à saúde, à barra de equilíbrio e de desmembramento.",
    davidabdc3: "Aumenta o alcance da aura do Farol da Esperança e o custo de Energia Infernal para manter a possessão dentro da aura. Atacar uma unidade maligna possuída dentro da aura reduz a Energia Infernal do demônio.",
    davidspecialhability1: "Reduz o medo em você e em quaisquer companheiros de equipe que estejam dentro da aura da chama. As unidades malignas dentro da aura precisam de uma quantidade maior de Energia Infernal para serem possuídas.",
    davidspecialhability2: "Quando David bebe um Shemp's, ele e todos os Sobreviventes próximos recebem menos dano por um tempo limitado.",
    davidspecialhability3: "A pistola de pregos têm uma velocidade de recarga mais rápida e causa mais danos à saúde, à barra de equilíbrio e de desmembramento.",
    davidspecialhability4: "Aumenta o alcance da aura do Farol da Esperança e o custo de Energia Infernal para manter a possessão dentro da aura. Atacar uma unidade maligna possuída dentro da aura reduz a Energia Infernal do demônio.",
    davidspecialtitle1: "Farol da Esperança",
    davidspecialtitle2: "Estouro de Refrigerante",
    davidspecialtitle3: "Maestria de Armas: Pistola de Pregos",
    davidspecialtitle4: "Farol Turbinado",

    /* Lord Arthur */
    LordArthurAbilityDescription: "Quando ativada, essa habilidade aumenta o dano causado pelos seus ataques corpo a corpo e pelos de seus companheiros de equipe próximos, além de reduzir os níveis de medo; se Lord Arthur estiver com uma espada, ele causa dano extra.",
    lordarthurab1: "Mestre das Armas: Ataques Corpo a Corpo",
    lordarthurab2: "Maestria de Arma: Espada",
    lordarthurab3: "Abasteça o Fogo",
    lordarthurabdc1: "Você e todos os companheiros de equipe dentro do raio de ação da aura causam mais dano com ataques corpo a corpo; comece a partida com uma espada.",
    lordarthurabdc2: "A Espada tem uma velocidade de ataque maior e causa mais dano à vida, à barra de equilíbrio e de desmembramento.",
    lordarthurabdc3: "Se você executar um golpe final enquanto a Cólera do Lord estiver ativa, a habilidade dura mais tempo.",
    lordarthurspecialtitle1: "A Cólera do Lord",
    lordarthurspecialtitle2: "Mestre das Armas: Ataques Corpo a Corpo",
    lordarthurspecialtitle3: "Mestre em Armas: Espada",
    lordarthurspecialtitle4: "Abasteça o Fogo",
    lordarthurspecialhability1: "Quando ativada, essa habilidade aumenta o dano causado pelos seus ataques corpo a corpo e pelos de seus companheiros de equipe próximos, além de reduzir os níveis de medo; se Lord Arthur estiver com uma espada, ele causa dano extra.",
    lordarthurspecialhability2: "Você e todos os companheiros de equipe dentro do raio de ação da aura causam mais dano com ataques corpo a corpo; comece a partida com uma espada.",
    lordarthurspecialhability3: "A Espada tem uma velocidade de ataque maior e causa mais dano à vida, à barra de equilíbrio e de desmembramento.",
    lordarthurspecialhability4: "Se você executar um golpe final enquanto a Cólera do Lord estiver ativa, a habilidade dura mais tempo.",

    /* Ash Warrior */
    AshWarriorAbilityDescription: "Quando ativada, essa habilidade proporcionará recuperação de vida, redução do efeito de medo, aumento do dano causado e redução do dano recebido.",
    ashwarriorab1: "Explosão do Escudo",
    ashwarriorab2: "Finalize Forte",
    ashwarriorab3: "Maestria de Arma: Motosserra",
    ashwarriorabdc1: "Cada vez que o seu escudo perde uma barra, ocorre uma explosão que causa dano a todos os inimigos próximos.",
    ashwarriorabdc2: "Depois que Ash mata um inimigo com um golpe finalizador, ele recupera parte da barra de escudo.",
    ashwarriorabdc3: "A motosserra tem uma velocidade de ataque maior e causa mais dano à saúde, à barra de equilíbrio e de desmembramento.",
    ashwarriorspecialtitle1: "Poção do Sábio",
    ashwarriorspecialtitle2: "Explosão do Escudo",
    ashwarriorspecialtitle3: "Finalize Forte",
    ashwarriorspecialtitle4: "Maestria de Arma: Motosserra",
    ashwarriorspecialhability1: "Quando ativada, essa habilidade proporcionará recuperação de vida, redução do efeito de medo, aumento do dano causado e redução do dano recebido.",
    ashwarriorspecialhability2: "Cada vez que o seu escudo perde uma barra, ocorre uma explosão que causa dano a todos os inimigos próximos.",
    ashwarriorspecialhability3: "Depois que Ash mata um inimigo com um golpe finalizador, ele recupera parte da barra de escudo.",
    ashwarriorspecialhability4: "A motosserra tem uma velocidade de ataque maior e causa mais dano à saúde, à barra de equilíbrio e de desmembramento.",

    /* Ash Support */
    ashsupportspecialtitle1: "Presença Reconfortante",
    ashsupportspecialtitle2: "Cura Alternativa",
    ashsupportspecialtitle3: "Alvo Marcado: Dano",
    ashsupportspecialtitle4: "Alvo Marcado: Cura",
    ashsupportspecialhability1: "Quando ativada, essa habilidade reduz os níveis de medo em você e nos companheiros de equipe próximos.",
    ashsupportspecialhability2: "Ataques corpo a corpo pesados bem-sucedidos restauram parcialmente a saúde para você e para seus companheiros de equipe próximos.",
    ashsupportspecialhability3: "Os tiros na cabeça marcam o alvo por um tempo limitado; durante esse período, os tiros subsequentes disparados por você ou por seus companheiros de equipe causam dano adicional.",
    ashsupportspecialhability4: "Os tiros na cabeça marcam o alvo por um tempo limitado; durante esse período, os tiros subsequentes disparados por você ou por seus companheiros de equipe restauram uma porcentagem do dano causado como vida para vocês.",

    /* Ash Hunter */
    ashhunterspecialtitle1: "Exorcista",
    ashhunterspecialtitle2: "Caçador de Tesouros",
    ashhunterspecialtitle3: "Sou o cara com o cano duplo",
    ashhunterspecialtitle4: "Maestria de Arma: Cano duplo",
    ashhunterspecialhability1: "A ativação dessa habilidade expulsa o demônio de qualquer Sobrevivente ou unidade básica possuída. Se usada em uma unidade de elite ou chefe possuída, a habilidade drena parte da Energia Infernal do demônio.",
    ashhunterspecialhability2: "Ver caixas de suprimentos através das paredes a curta distância.",
    ashhunterspecialhability3: "Comece a partida com o cano duplo.",
    ashhunterspecialhability4: "O Cano Duplo tem uma velocidade de recarga mais rápido e causa mais dano à saúde, à barra de equilíbrio e de desmembramento.",

    /* Scotty */
    scottyspecialtitle1: "Impulso Trovão",
    scottyspecialtitle2: "Danos Colaterais",
    scottyspecialtitle3: "Terapia de Exposição",
    scottyspecialtitle4: "Maestria de Arma: Machado de Lenhador",
    scottyspecialhability1: "Quando ativada, essa habilidade explosiva causa dano a todos os inimigos na área ao redor.",
    scottyspecialhability2: "Seus ataques corpo a corpo pesados infligem dano adicional aos inimigos próximos.",
    scottyspecialhability3: "Reduz parcialmente seus níveis de medo a cada inimigo que você mata.",
    scottyspecialhability4: "O Machado de Lenhador tem uma velocidade de ataque maior e causa mais dano à saúde, à barra de equilíbrio e de desmembramento.",

    /* Pablo */
    pablospecialtitle1: "Presente de El Brujo Especial",
    pablospecialtitle2: "Camuflagem Infernal",
    pablospecialtitle3: "Legado de El Brujo",
    pablospecialtitle4: "Proteção Shamanica",
    pablospecialhability1: "Ative essa habilidade para começar a criar um amuleto e, ao terminar, solte-o no chão.",
    pablospecialhability2: "Os demônios não conseguem mais detectar você por meio da Visão do Demônio. Ao usar um amuleto, os sobreviventes próximos ficam indetectáveis pela Visão do Demônio por um tempo limitado.",
    pablospecialhability3: "Comece a partida com um amuleto adicional. Além disso, aumenta o número máximo de amuletos que você pode carregar. Quando Pablo usa um amuleto, os Sobreviventes próximos recuperam parte de sua barra de escudo.",
    pablospecialhability4: "Sua barra de escudo se recuperará gradualmente com o tempo até que você tenha pelo menos 1 barra cheia.",

    /* Ash Leader */
    ashleaderspecialtitle1: "Apareça e Detone!",
    ashleaderspecialtitle2: "El Jefe",
    ashleaderspecialtitle3: "Velha Amiga",
    ashleaderspecialtitle4: "El Jefe Grande",
    ashleaderspecialhability1: "Ativa habilidade que gera uma explosão, causando dano à barra de equilíbrio dos inimigos.",
    ashleaderspecialhability2: "Uma aura que afeta todos os sobreviventes dentro do alcance, aumentando sua resistência ao medo e o dano que causam.",
    ashleaderspecialhability3: "Comece a partida com a motosserra.",
    ashleaderspecialhability4: "Aumenta os efeitos da sua aura quando você executa um finalizador ou desmembra um inimigo.",

    /* Annie */
    anniespecialtitle1: "Acerte Onde Dói",
    anniespecialtitle2: "Morteiro",
    anniespecialtitle3: "Golpe Demolidor",
    anniespecialtitle4: "Rebatedor",
    anniespecialhability1: "Quando ativada, essa habilidade aumenta o dano à distância causado por Annie e por quaisquer companheiros de equipe que estejam próximos a ela.",
    anniespecialhability2: "Você e todos os companheiros de equipe dentro do raio de efeito desta aura causam mais dano com armas de longo alcance.",
    anniespecialhability3: "Os ataques realizados por você e seus companheiros de equipe dentro do raio de efeito dessa aura causam mais dano à barra de equilíbrio das unidades malignas básicas.",
    anniespecialhability4: "Os ataques realizados por você e seus companheiros de equipe dentro do raio de efeito dessa aura causam mais dano à barra de equilíbrio das unidades malignas de elite e chefe.",

    /* Ruby */
    rubyspecialtitle1: "Maldição de Lilith",
    rubyspecialtitle2: "Devoradora de Alma",
    rubyspecialtitle3: "Anatema",
    rubyspecialtitle4: "Estudo Rápido",
    rubyspecialhability1: "Quando ativada, Ruby consome gradualmente as almas acumuladas para carregar sua habilidade exclusiva. Se for desativada ou ficar sem almas, Ruby provocará uma explosão mortal que causa dano às unidades malignas dentro do alcance e cura os Sobreviventes próximos.",
    rubyspecialhability2: "Ruby regenera a vida até um certo limite. Por ser uma Sombria, ela não pode coletar nem usar um amuleto. Em contrapartida, ela absorve as almas das unidades malignas que morrem dentro de sua aura, aumentando os efeitos desta.",
    rubyspecialhability3: "Aumenta o limiar de medo e o custo de Energia Infernal necessários para que Ruby seja possuída. Além disso, reduz o dano recebido quando a possessão termina e aumenta a regeneração de vida de Ruby no modo Devoradora de Almas.",
    rubyspecialhability4: "Matar uma unidade maligna com uma arma corpo a corpo aumenta o dano corpo a corpo de Ruby. Por outro lado, matar uma unidade maligna com uma arma de longo alcance aumenta o dano de longo alcance dela.",

    /* Brock */
    brockspecialtitle1: "Todos os Olhos em Mim",
    brockspecialtitle2: "Alma da Festa",
    brockspecialtitle3: "Laços de Sangue",
    brockspecialtitle4: "Eu Sou o Gerente",
    brockspecialhability1: "Quando ativada, essa habilidade confere imunidade a empurrões e aumenta o alcance da sua aura. Por sua vez, os companheiros de equipe que estiverem dentro do alcance potencializam os efeitos da habilidade Alma da Festa de Brock.",
    brockspecialhability2: "Os efeitos da aura de Brock são influenciados pela classe de seus companheiros de equipe.",
    brockspecialhability3: "Os efeitos da aura de Brock variam dependendo se seus companheiros de equipe são membros da família Williams.",
    brockspecialhability4: "Aumenta a quantidade máxima de Shemp's Cola, munição, amuletos e fósforos que Brock pode carregar.",

    /* Blacksmith */
    blacksmithspecialtitle1: "Bigorna Vingativa",
    blacksmithspecialtitle2: "Mestre de Armas: Corpo a Corpo",
    blacksmithspecialtitle3: "Duro Como Pregos",
    blacksmithspecialtitle4: "Bruto e Pronto",
    blacksmithspecialhability1: "Quando ativado, o Ferreiro funde sucatas de metal para forjar uma arma aleatória. Quanto mais sucatas de metal você tiver, maior será sua chance de criar uma arma de alta qualidade.",
    blacksmithspecialhability2: "As armas corpo-a-corpo têm uma velocidade de ataque maior e causam mais dano à saúde, à barra de equilíbrio e de desmembramento. Em contrapartida, o Ferreiro não pode usar armas de longo alcance.",
    blacksmithspecialhability3: "Aumenta a saúde máxima do Ferreiro.",
    blacksmithspecialhability4: "Ao usar um amuleto, o Ferreiro e os Sobreviventes próximos têm seu dano aumentado por um tempo limitado. Se você tiver sorte, o amuleto pode não quebrar, e assim você poderá continuar usando-o!",

    /* Henry */
    henryspecialtitle1: "Imparável",
    henryspecialtitle2: "Escudos Acima",
    henryspecialtitle3: "Ricochete",
    henryspecialtitle4: "Endurecido em Batalha",
    henryspecialhability1: "Ativar essa habilidade impede temporariamente dano a saúde ou ao escudo.",
    henryspecialhability2: "Comece a partida com uma barra de escudo adicional.",
    henryspecialhability3: "Se você tiver algum escudo, uma porcentagem do dano recebido será refletida de volta para o seu atacante.",
    henryspecialhability4: "Aumenta a saúde máxima e o comprimento da barra de escudo.",

    /* Cheryl */
    cherylspecialtitle1: "Toque Curativo",
    cherylspecialtitle2: "Montanha-Russa de Refrigerante",
    cherylspecialtitle3: "Coragem no Contato",
    cherylspecialtitle4: "Cura Pelo Contato",
    cherylspecialhability1: "Ative essa habilidade para criar uma zona de cura para você e seus companheiros de equipe.",
    cherylspecialhability2: "Carregue mais Shemp's Cola e comece a partida com um a mais no seu inventário.",
    cherylspecialhability3: "Beber uma Shemp's Cola reduz parcialmente o seu medo e o medo dos companheiros de equipe que estão por perto.",
    cherylspecialhability4: "Quando você bebe uma Shemp's Cola, Cheryl e os companheiros de equipe próximos ganham uma quantidade maior de vida.",

    /* Kelly */
    kellyspecialtitle1: "Tiro Deslizante",
    kellyspecialtitle2: "Meastria de Arma: Martelo de Carne",
    kellyspecialtitle3: "Tiro de Contra-ataque",
    kellyspecialtitle4: "Frenesi de Batalha",
    kellyspecialhability1: "Quando ativada, você se esquiva sem consumir vigor e seus ataques de longo alcance causam dano de sangramento ao alvo por um curto período.",
    kellyspecialhability2: "O Martelo de Carne tem uma velocidade de ataque maior e causa mais dano à saúde, à barra de equilíbrio e de desmembramento.",
    kellyspecialhability3: "Seu próximo ataque à distância após uma esquiva bem-sucedida causa dano de sangramento no seu alvo por um curto período de tempo.",
    kellyspecialhability4: "Aumenta a quantidade de dano corpo a corpo que você causa quanto mais tempo permanecer em sustentando combate.",

    /* Amanda */
    amandaspecialtitle1: "Munição Pra Dias",
    amandaspecialtitle2: "Arma Secundária Confiável",
    amandaspecialtitle3: "Maestria de Arma: Pistola",
    amandaspecialtitle4: "Acurácia Conta",
    amandaspecialhability1: "Quando ativada, essa habilidade permite que você dispare temporariamente suas armas de longo alcance sem gastar munição.",
    amandaspecialhability2: "Comece a partida com uma pistola.",
    amandaspecialhability3: "A Pistola tem uma velocidade de recarga mais rápida e causa mais dano à saúde, à barra de equilíbrio e de desmembramento.",
    amandaspecialhability4: "O dano causado pelas suas armas de longo alcance aumenta a cada acerto consecutivo.",

    /* Pontos Fortes */
    edstrength: "Por ser Caçador ele tem muita stamina.",
    kellystrength: "Como ela é Caçadora, ela tem muita resistência.",

    miastrength: "Ela tem o maior dano do jogo.",

    davidstrength: "É o único Suporte útil, e forte, no livro.",

    lordarthurstrength: "Pode abaixar o próprio medo sozinho.",

    ashwarriorstrength: "Ganha barra de escudo realizando finalizador nos demônios.",

    ashsupportstrength: "Consegue abaixar o próprio medo.",
    ashsupportstrength2: "Consegue se curar sozinho ao acertar ataques pesados nos demônios.",

    scottystrength: "Ele tem maestria com a arma de corpo a corpo mais forte do jogo.",

    pablostrength: "Consegue criar amuletos.",

    rubystrength: "Ela consegue se curar automaticamente até uns 35%/40% de saúde devido a sua habilidade “Devoradora de Alma”, e também pode se curar sozinha com sua outra habilidade “Maldição de Lilith”.",
    rubystrength2: "Devido ao bônus de Regeneração de Vigor da Aura dela, Ruby tem um Vigor razoavelmente bom.",

    brockstrength: "Ele consegue carregar 5 Shemps, 5 amuletos, 5 fósforos e +15 de munições.",
    blacksmithstrength: "Ele tem maestria com todas as armas corpo-a-corpo.",
    blacksmithstrength2: "Ele tem muita saúde! Suporte tem 1.375 de saúde, mas o Ferreiro, devido a sua habilidade “Duro Como Pregos”, tem +400 de saúde, então ele tem no total 1.775 de saúde, superando a saúde dos Guerreiros (1.630), que é a maior de todas.",

    henrystrength: "Ele tem a maior saúde do jogo! Guerreiro tem 1.630 de saúde, Henry tem +10% de saúde (163) ou 12.5% [P1] (203,75), devido a sua habilidade “Endurecido em Batalha”, então no total ele tem 1.793 de saúde, e se tiver prestigio tem 1.833.",

    /* Pontos Fracos */
    weaknesses: "Pontos Fracos",
    edweak1: "Ele possui pouca saúde por ser Caçador.",
    kellyweak1: "Ela possui pouca saúde por ser Caçadora.",

    miaweak1: "O medo dela sobe muito rápido, então você precisa vigiar seu nível de medo constantemente para que o demônio não saiba onde você está.",

    davidweak1: "Ele tem maestria com uma arma horrível, que dá pouco dano e gasta muita munição.",

    lordarthurweak1: "A espada tem um manejo difícil.",

    ashwarriorweak1: "Por ser Guerreiro tem pouco Vigor.",

    ashsupportweak1: "Ataques pesados são lentos, então companheiros de equipe podem matar os demônios, ou realizar um finalizador, antes que você acerte o golpe e cure todos.",

    scottyweak1: "A habilidade especial dele é horrível.",

    pabloweak1: "Ele é fraco no livro.",

    rubyweak1: "Ela não controla quando a explosão da sua habilidade irá acontecer, então o poder pode ser muitas vezes usado em vão.",
    blacksmithweak1: "Ele não pode carregar armas de longe alcance.",
    blacksmithweak2: "Ele não pode escolher qual arma vai forjar, nem sequer pode escolher o tipo de arma se de corpo-a-corpo ou de longo alcance, então pode passar muito tempo coletando sucatas para no fim forjar uma arma ruim ou que não é útil para ninguém.",
    blacksmithweak3: "Ele perde muito tempo coletando sucatas e só pode fazer uma arma lendária durante a partida. Talvez ele consiga fazer mais uma arma lendária, mas apenas se a partida demorar, tiver muitos demônio para matar, e perder tempo coletando as sucatas.",

    brockweak1: "Ele tem o pior Vigor dos líderes e possívelmente entre todos os personagens.",

    

    /* DICAS GERAIS */
    generaltips: "Dicas Gerais",
    geraltip1: "Se pegar um carro ou atirar o Demônio conseguirá ver sua localização, então jamais faça isso no inicio da partida! Só faça isso quando já tiver pegado todas as partes do mapa e já estiver na Adaga/Página.",
    geraltip2: "Apresse-se em fazer os objetivos. Assim que a partida começar já vá atrás das partes do mapa e pegue coisas pelo caminho, mas na direção das partes do mapa. Quanto mais tempo você demorar, mais forte o Demônio ficará, e quanto mais forte ele ficar pior será para você seu time.",
    geraltip3: "Se o Demônio for fraco dá para 2 pessoas fazerem a Adaga e 2 fazerem a Página ao mesmo tempo, assim o jogo acaba mais rápido, nerfa o Demônio e ele não saberá o que fazer (tendo que decidir em qual deles ir). Da pra tentar isso com um cara mediano, mas você tem que se garantir (com alguém forte não faça isso!).",
    geraltip4: "Se o Demônio possuir algum companheiro seu, largue sua arma e bata nele no soco, pois você terá muita velocidade, baterá sem parar, e ele não conseguirá fazer nada! Mas isso não é um metodo 100% garantido e você tem que acertar o timming.",
    geraltip5: "Se você estiver usando uma arma rápida, tipo facão, seringa, picareta, etc, e seu medo estiver alto, jogue-a no chão, senão o Demônio vai te possuir e bater tão rápido nos seus companheiros que eles não poderão fazer nada e vão cair (pelo menos na Adaga/Página porque o Demônio terá muita vida).",
    geraltip6: "Diferente do que fazem não jogue sua arma de corpo-a-corpo no chão se tiver com medo alto, porque senão o Demônio vai se possuir e bater no soco em seus amigos e não tem como se esquivar disso, então ou eles vão morrer ou perder bastante saúde!",
    geraltip7: "Contra Demônios que são faceis de matar como Eligos e Baal use armas rápidas como picareta, facão, faca, etc, e contra demônios fortes/resistentes como Ash Maligno e Henrietta use armas fortes como machado, marreta, etc.",
    geraltip8: "O responsável por matar o Flautista é o Suporte, senão o Lider. O Guerreiro é a força do time, então ele não pode sair do objetivo por nada, e o Caçador é o segundo mais forte, as vezes ele é até mesmo mais forte que o Guerreiro, então também não pode sair, mesmo tendo mais stamina e podendo matar o Flautista de longe.",
    geraltip9: "Guerreiro tem a maior saúde do jogo, enquanto que o caçador tem a pior saúde do jogo. Lider = 1.375 HP. Guerreiro = 1.630 HP. Caçador = 950 HP. Suporte = 1.375 HP.",
    geraltip10: "Mesmo que você não seja Suporte, se tiver um Caçador na sua equipe cate munição para ajudá-lo.",
    geraltip11: "Para facilitar o catamento de munição pegue uma arma, assim você irá catar um tipo de munição, pelo menos, automaticamente ao passar perto da munição, isso economizará tempo e esforço.",
    geraltip12: "Não dê as costas para um Deadite possuida que está te batendo no meio do nada, porque você não conseguirá ver o momento em que ele vai te atacar para poder se esquivar, então você vai tomar muita porrada e poderá morrer sem conseguir fazer nada. Além disso outras deadites podem aparecer atrás de você e você nem saberá quem está te atacando ou quando esquivar.",
    geraltip13: "Existem glitchs de Demônios e muitos jogadores os usam, como o de energia infinita da Bruxa, então tenha cuidado.",
    geraltip14: "Se você caiu em uma armadilha ao tentar ir a algum lugar não use outro caminho, senão você poderá cair em outra armadilha. Isso parece ser um instinto natural dos jogadores, todos fazem isso, mas você não deve fazer isso ou irá cair em várias armadilhas. Você tem que passar pelo mesmo caminho que estava seguindo e caiu na armadilha porque já não terá mais armadilhas la´, porque você liberou o caminho.",
    geraltip15: "Conheça a sequência de golpes de cada Demônio/Deadite para poder se esquivar na hora certa! Tem uns que batem mais rápido, outros mais lentos, uns tem golpes a curta distancia, outros a grande distancia, outros tem uma sequência pequena, outro tem uma sequencia com vários golpes. E veja quais tipos de poder (normal ou pesado) e sequência o jogador Demônio está usando.",
    geraltip16: "Para dropar todas as munições de uma vez aperte o botão R.",
    geraltip17: "Baal pode colocar armadilhas para serem acionadas onde quiser e geralmente colocam na sua frente, então atente-se a isso, e se estiver correndo faça isso em zigue-zague para desviar das possiveis armadilhas que ele vai colocar, porque ele vai.",
    geraltip18: "Nem o Suporte nem o Atirador (que não poderá atirar no inicio) são fortes no corpo-a-corpo, então ajude-os se Deadites estiverem batendo neles e você for Guerreiro ou Lider.",
    geraltip19: "Quando o Chefe morre ele dropa um refrigerante ou um amuleto.",

    /* DEMONS */

      /* Dicas Gerais Demônio*/
      demongeneraltip1: "Para invocar o Chefe não tem custo de energia infernal, apenas para mantê-lo.",
      demongeneraltip2: "Sobreviventes podem usar glitchs, como o de correr usando a habilidade especial/refrigerante Shemp's ou bater sem parar, então tenha cuidado.",
      demongeneraltip3: "Verá que tudo depende do livro. Tem jogadores demônio fracos que perdem facil em todos os objetivos, mas conseguem destruir o livro e ganham a partida. Então foque em uma build para isso, ou seja, foque em aumentar a barra de equilibrio das suas unidades e dano delas.",
      demongeneraltip4: "Quando o Chefe morre ele dropa um refrigerante Shemp's ou um amuleto, então se ver que vai morrer vá para longe e esconda-se para os Sobreviventes não verem e pegarem o item de cura.",
      demongeneraltip5: "Destrua todos os carros próximo quando os Sobreviventes ativarem a Adaga ou a Página de imediato. Dê prioridade para destruir os carros antes de ataca-los. Existem carros intocaveis, pois só spawnam quando um sobrevivente chega perto. Se um desses carros estiver próximo do objetivo você pode possuir um sobrevivente e levá-lo até o carro para spawnar ele e depois é só destruí-lo. Se não estiver próximo, nem vá atrás dos sobreviventes porque eles vão pegar o carro e escapar, então foque em botar armadilhas no próximo objetivo.",
      demongeneraltip6: "Demônios podem colocar Portais de Proximidade, que são portais invisiveis que são ativados quando algum Sobrevivente chega perto e eles não somem com tempo nem com distância elas só sumirão se você colocar novas em outro lugar; demônios podem colocar 1 portal de proximidade básico e 1 de elite, só Baal consegue colocar 2 de portal básico). Esses portais são perfeitos para colocar nos objetivos como armadilhas para quando os Sobreviventes chegarem ou no corpo de algum Sobrevivente morto ou caído, assim, além das unidades que saírão desses portais, você ainda pode colocar mais portais normais e terão muitos demônios para os Sobreviventes materem. E os Portais de Proximidade consomem menos energia infernal para serem posicionados.",

      /* Eligos */
      EligosBio: "Eligos pode ser chamado de muitas coisas, mas “demônio menor” não é uma delas. Além da habilidade de lançar pedras com a mente, ele possui o poder telecinético de atordoar temporariamente todos os Sobreviventes próximos. Ele também fica invisível quando se move, então boa sorte para detê-lo.",
      EligosAbility: "As unidades que você possui têm mais vida, causam mais dano e seus ataques aumentam o medo nos alvos. Além disso, as unidades malignas possuídas causam dano de sangramento.",
      EligosAb1: "Onda Telecinética",
      EligosAb2: "Lançamento de Pedras",
      EligosAb3: "Aperto Psíquico",
      EligosAbInfo1: "Eligos usa o poder telecinético para imobilizar os Sobreviventes próximos.",
      EligosAbInfo2: "Eligos lança pedras nos Sobreviventes.",
      EligosAbInfo3: "Eligos usa a telecinesia para imobilizar e causar dano a um Sobrevivente. Este ataque não pode ser esquivado. Para quebrar a imobilização, outros Sobreviventes devem atacar Eligos.",

    edbio: "Sendo um caçador de relíquias, o Professor Associado Ed Getly entende a importância de uma lanterna. A bateria da lanterna de Ed duram mais tempo e sua tecnica ativa lhe permite usar uma lanterna especial para detectar e desarmar armadilhas demoniacas. ele tem 'o jeito' para encontrar armas de melhor qualidade e, simplesmente por estar por perto, ele proporicona essa vantagem a todos os membros de equipe da partida. Como se isso tudo não fosse o bastante, ele ainda é perito de besta.",
    miabio: "Mia Allen jurou manter o controle. Além de ter maestria com o facão, ela aprendeu a transformar seu medo em força. Ela tem a capacidade de aumentar seu próprio nível de medo, tornando-se invulnerável à possessão e permitindo-lhe causar mais danos à medida que esse nível aumenta. Os inimigos temem seus ataques poderosos porque uma porcentagem do dano que causam é automaticamente convertida em sangramento prolongado.",
    davidbio: "David Allen nem sempre esteve presente para seus entes queridos. Desta vez, ele não vai mais fugir. Sua coragem renovada é simbolizada pela capacidade de acender uma fogueira improvisada que, ao mesmo tempo, diminui o medo dos outros Sobreviventes e enfraquece a capacidade do demônio de possuí-los.",
    lordarthurbio: "Senhor protetor do Castelo de Kandar, Arthur é um líder extraordinariamente inspirador. Ele aumenta automaticamente o dano corpo a corpo causado por qualquer Sobrevivente próximo. Se Arthur decidir liberar totalmente sua ira, os companheiros que estiverem por perto recebem um aumento ainda maior no dano corpo a corpo causado e uma redução de medo.",
    ashwarriorbio: "Ele teve a chance de se tornar rei. Em vez disso, este Ash voltou da Idade Média para salvar o mundo do mal. Extremamente resistente em combate, ele consegue regenerar parcialmente seu escudo ao desferir ataques finalizadores. Quando esgotado, seu escudo explode, causando dano aos inimigos próximos. Ele é um mestre da motosserra, mas, se tudo mais falhar, pode beber a poção do Sábio para ganhar uma melhoria.",
    ashsupportbio: "Esse Ash, de rosto jovem, está sempre cuidando do seu grupo. Sua habilidade ativa reduz o nível de medo dos Sobreviventes próximos, e uma parte do dano causado por seus ataques corpo a corpo pesados sempre concede cura aos companheiros de equipe próximos. Seus tiros na cabeça também marcam os alvos, de modo que o próximo Sobrevivente a acertar esse inimigo causa dano extra e recebe um pouco de cura.",
    ashhunterbio: "Depois de perder o amor de sua vida para as forças das trevas, esse Ash logo encontrou um novo amor: seu cano duplo. Ele começa todas as partidas com ele e sabe manuseá-lo com mais eficácia do que qualquer outra pessoa no planeta. Sua experiência lhe conferiu a capacidade de detectar caixas de suprimentos próximas através das paredes e uma habilidade única que lhe permite expulsar o demônio de qualquer humano ou Deadite que esteja por perto.",
    scottybio: "Seja para contar uma piada ou acabar com uma Deadite, Scotty, o melhor amigo de Ash, está sempre pronto! Um mestre com um machado de lenhador, os ataques corpo a corpo pesados de Scotty causam dano colateral aos inimigos ao redor, e seus níveis de medo diminuem a cada morte. Ele possui uma habilidade única capaz de desencadear uma explosão devastadora que causa dano a todos os inimigos ao seu redor com um único impulso.",
    pablobio: "Como El Brujo Especial, Pablo é dotado de grande talento nas artes shamanicas. Seu poder o torna invisível à Visão Demoníaca Kandariana. Ele começa cada partida com um amuleto, regenera seu escudo quando está fora de combate e pode criar um novo amuleto usando suas habilidades únicas.",
    ashleaderbio: "Esse Ash vem dando uma surra no Mal há mais de trinta anos, e isso lhe confere uma aura de liderança. Os Sobreviventes próximos se beneficiam da capacidade de causar mais dano e são mais resistentes ao medo. Os efeitos dessa aura são temporariamente intensificados quando Ash executa um golpe finalizador ou causa desmembramento. Ele começa todas as partidas com sua fiel motosserra, e sua habilidade exclusiva libera uma explosão que reduz a barra de equilíbrio dos inimigos próximos.",
    anniebio: "Filha do professor Raymond Knowby, Annie compreende o Mal desencadeado pelo Necronomicon e sabe o que é necessário para derrotá-lo. Outros Sobreviventes causam mais dano com armas de longo alcance e à barra de equilíbrio quando estão na presença dela.",
    rubybio: "Ruby tem um sonho: comandar os poderes das trevas. E ela está determinada a abrir caminho até o topo, matando quem estiver no seu caminho. Essa Sombria escraviza as almas daqueles que são mortos dentro de sua aura para aumentar seu poder. Além disso, ela pode fazê-los explodir, curando seus companheiros de equipe e eliminando as unidades malignas nas proximidades.",
    brockbio: "É verdade que Brock Williams é um velho desprezível com sérios problemas de limites pessoais, mas ele sabe uma coisa ou duas sobre como controlar auras. Brock consegue modificar o efeito de sua aura, dependendo da classe dos seus camaradas Sobreviventes. Além disso, suas calças cargo largas podem carregar uma quantidade absurda dos bons — admito que essa é a única razão pela qual você se aproximaria dessas calças cargo largas. Assim que ele usa sua habilidade ativa, quanto mais Sobreviventes estiverem por perto, mais poderosa sua aura se torna.",
    blacksmithbio: "Boa sorte em encontrar alguém tão habilidoso no trabalho com ferro quanto o Ferreiro de Kandar! Esse artesão consegue criar todos os tipos de armas sofisticadas a partir de pouco mais do que sucata de metal. Ele também sabe como empunhá-las — espere até vê-lo com uma arma corpo-a-corpo nas mãos.",
    henrybio: "O Duque de Shale e Senhor das Terras do Norte, Henry, o Vermelho, é um guerreiro robusto que se sente mais à vontade lutando na linha de frente. Ele possui mais vida e maior capacidade de escudo, além de uma habilidade ativa que o torna temporariamente invulnerável a danos. Como se isso não bastasse, qualquer inimigo que ousar atacá-lo paga por sua insolência recebendo danos automáticos em retaliação.",
    cherylbio: "Especialista na arte da cura, Cheryl, a irmãzinha de Ash, é capaz de reduzir os níveis de medo e restaurar alguma saúde dos Sobreviventes próximos sempre que bebe um Shemp’s Cola. Ela começa cada partida com um Shemp’s em seu inventário e bem como possui capacidade de carregamento aumentada para elas. Ela possui uma habilidade única que lhe permite criar uma zona de cura que restaura a saúde de todos os Sobreviventes próximos ao longo do tempo.",
    kellybio: "Caçadora ágil e implacável, Kelly se torna cada vez mais perigosa quanto mais tempo passa em combate corpo a corpo. Some isso a sua maestria com martelo de carne, e os Deadites não estão a salvo em lugar algum perto dela. Além disso, como atiradora habilidosa, Kelly tem a capacidade de causar dano de sangramento com qualquer ataque de longo alcance após se esquivar. Sua habilidade única lhe confere a capacidade temporária de se esquivar sem consumir vigor e de causar dano de sangramento com todos os ataques de longo alcance.",
    amandabio: "Ninguém maneja uma pistola como a Detetive Fisher. Nas mãos dela, tem velocidade de ataque aumentada e causa mais dano à saúde, à barra de equilíbrio e de desmembramento. Ela começa cada partida com sua fiel arma secundária, e cada acerto consecutivo que ela desferir com qualquer arma de longo alcance aumenta o dano do acerto seguinte. Com sua habilidade ativa exclusiva, Amanda pode disparar qualquer arma de longo alcance sem consumir munição por um tempo limitado.",
  },

  /* ENGLISH */
  en: {
    title: "Evil Dead Tips",
    back: "Back",
    strengths: "Strengths",
    stats: "Stats",
    damage: "Damage",
    speed: "Speed",
    abilities: "Abilities",
    weapons: "Weapons",
    melee: "Melee",
    ranged: "Ranged",
    subtitle: "Tips and Strategies",
    survivors: "Survivors",
    demons: "Demons",
    classes: "Classes",
    characters: "Characters",
    leader: "Leader",
    warrior: "Warrior",
    hunter: "Hunter",
    support: "Support",
    exclusive: "Exclusive",
    voice_lines: "Voice Lines",
    unreleased: "Unreleased",
    nodescription: "No description.",
    crates: "Crates",

    /* Personagens */
    lash: "Ash (Leader)",
    wash: "Ash (Warrior)",
    hash: "Ash (Hunter)",
    sash: "Ash (Support)",
    eligos: "Eligos - Puppeteer",
    puppeteer: "Puppeteer",
    necromancer: "Necromancer",
    warlord: "Warlord",
    plaguebringer: "Plaguebringer",
    schemer: "Schemer",
    evilash: "Evil Ash",
    witch: "Witch",
    blacksmith: "Blacksmith",

    /* Armas */
    TypesOfAmmunition: "Types of Ammunition",
    TypesOfMeleeWeapons: "Types of Melee Weapons",
    HandGunAmmo: "Hand Gun Ammo",
    LongGunAmmo: "Long Gun Ammo",
    SpecialGunAmmo: "Special Gun Ammo",
    Onehandedmeleeweapons: "One Handed Melee Weapons",
    Twohandedmeleeweapons: "Two Handed Melee Weapons",
    BluntWeapons: "Blunt Weapons",
    SharpWeapons: "Sharp Weapons",
    WeaponMastery: "Weapon Mastery",

    Dismemberment: "Dismemberment",
    Balancebar: "Balance bar",
    Reloadtime: "Reload time",
    Range: "Range",
    Damage: "Damage",
    AmmoCapacity: "Ammo capacity",
    RateOfFire: "Rate of fire",
    AttackSpeed: "Attack Speed",
    AmountConvertedToBleedingDamage: "Amount Converted To Bleeding Damage",
    BleedingDuration: "Bleeding Duration",
    FearThreshold: "Fear Threshold",
    MaximumDamage: "Maximum Damage",
    FearIncreasePerSecond: "Fear Increase Per Second",
    FearReductionPerKill: "Fear Reduction Per Kill",
    MeleeDamage: "Melee Damage",
    NoMastery: "This character does not have any weapon mastery.",


      /* Melee */
      chainsaw: "Chainsaw",
      handaxe: "Hand Axe",
      scythe: "Scythe",
      huntingknife: "Hunting Knife",
      bat: "Nailed Bat",
      lumberjackaxe: "Lumberjack Axe",
      sledgehammer: "Sledgehammer",
      meatcleaver: "Meat Cleaver",
      spear: "Improvised Spear",
      meathammer: "Meat Hammer",
      machete: "Machete",
      pickaxe: "Pickaxe",
      shovel: "Shovel",
      sword: "Sword",
      arthursword: "Arthur's Fabled Sword",
      tranquilizer: "Syringe",
      pipe: "Lead Pipe",
      mace: "Mace",
      quarterstaff: "Staff",
      fist: "Fist",
      powerglove: "Power Glove",

      /* Ranged */
      crossbow: "Crossbow",
      explosivecrossbow: "Explosive Crossbow",
      repeatingcrossbow: "Repeating Crossbow",
      singleshotgun: "Blunderbuss",
      grenadelauncher: "Grenade Launcher",
      handgun: "Handgun",
      revolver: "Revolver",
      shotgun: "Shotgun",
      huntingrifle: "Hunting Rifle",
      leveractionrifle: "Lever Action Rifle",
      longstick: "Double-Barrel",
      boomstick: "Boomstick",
      nailgun: "Nailgun",
      submachinegun: "Submachine Gun",
      sawgun: "Sawgun",
      minigun: "Minigun",
      harpoon: "Harpoon Launcher",
      flamethrower: "Flamethrower",

      /* Melee Desc */
      machetedesc: "This well-balanced blade provides superior speed, damage and dismemberment. Sharp. One-handed.",
      sledgehammerdesc: "This beast of a melee weapon is as slow as it is destructive. Blunt. Two-handed.",
      shoveldesc: "It isn't fast, but nothing hits quite like a shovel. Blunt. Two-handed.",
      chainsawdesc: "This weapon can be used only by Evil Dead II Ash, Army of Darkness Ash, and Ash vs. Evil Dead Ash. It slices through Deadites with ease. Sharp. One-handed.",
      lumberjackaxedesc: "If you need a weapon that deals high damage and dismemberment, but isn't particularly fast, this one's for you. Sharp. Two-handed.",
      knifedesc: "This weapon makes up for its short range with its high attack speed. Sharp. One-handed.",
      sworddesc: "This noble weapon isn't fast but it swings wide and dismembers like only a saber can. Sharp. Two-handed.",
      batdesc: "Sure, it's slow, but the this weapon deals lots of damage and reduces enemies' balance bar with a grand slam to the head. Blunt. Two-handed.",
      pickaxedesc: "This mining tool has well-balanced stats and is particularly useful for excavating Deadite brains. Blunt. One-handed.",
      meathammerdesc: "It's got average damage and speed, but triggers special attacks like a boss. Blunt. One-handed.",
      meatcleaverdesc: "What this weapon lacks in range, it makes up for with speed and dismemberment ability. Sharp. One-handed.",
      handaxedesc: "This weapon balances damage, attack speed and dismemberment. Sharp. One-handed.",
      speardesc: "This slashing and piercing weapon has considerable range. Sharp. Two-handed.",
      tranquilizerdesc: "You'll have to get up close and personal to use the syringes, but ana attack by these dual-wielded bad boys deals significant balance bar damage to any evil unit. Blunt. Two-Handed.",
      macedesc: "This weapon is slow but powerful, perfect for going medieval on Deadites. Blunt. One-handed.",
      pipedesc: "This hunk of metal if home to a whole new variant of tetanus. Blunt. Two-handed.",
      quarterstaffdesc: "A design classic. The humble stick has settled disputes since the beginning of time. Blunt, two-handed.",
      scythedesc: "Act like the Grim Reaper and put these deadites to rest. Sharp. Two Handed.",
      arthursworddesc: "Lord Arthur's sword boy had the cushiest job at Castle Kandar. He had ONE job: Don't lose the fabled sword. This generation has no work ethic.",
      arthur_mission: "Available only in Mission 5, “Homecoming King”.",

      /* Ranged Desc */
      crossbowdesc: "This very powerful weapon is painfuly slow to reload, so make every shot count.",
      repeatingcrossbowdesc: "This crossbow was modified to increase its ammo capacity and rate of fire. Make sure your enemy gets the point - over and over again, in rapid succession.",
      explosivecrossbowdesc: "It's slow to reload but the blast is worth the wait.",
      handgundesc: "The Pistol is a versatile ranged weapon tht gets the job done.",
      nailgundesc: "It fires fast and holds a lot of ammo, but inflicts low damage.",
      boomstickdesc: "Deadly at close range, this firearm is Ash's favorite for a reason.",
      sawgundesc: "It's a gun that shoots saw blades and a dismemberment machine.",
      huntingrifledesc: "Deadly and accurate, the hunting rifle is perfect for long distance kills.",
      submachinegundesc: "Highly effective in the short and medium range, this beauty sure ticks many boxes.",
      singleshotgundesc: "Sure, it's slow to reload and doesn't have the best range, but it packs a punch up close and makes you look like a pirate.",
      revolverdesc: "It's powerful at short range against a single target.",
      leveractionrifledesc: "It's got a decent rate of fire and ammo capacity. Besides, cowboys used this rifle. Who doesn't want to shoot Deadites like a cowboy?",
      grenadelauncherdesc: "It's time to Lock, Load and KABOOOM these Deadites away!",
      shotgundesc: "The shotgun delivers a short-range blast that can take out several enemies at once.",
      minigundesc: "Pull the trigger, feel the power, send them back to hell.",
      harpoondesc: "Originally designed to hunt sea creatures, this weapon is even better at skewering Deadites.",

        /* minigun voice lines */
        minigunvc1: " These things are dangerous",
        minigunvc2: " Yeah you want some more?",
        minigunvc3: " Eat lead.",
        minigunvc4: " Mmm. Heavy.",
        minigunvc5: " Hey baby!",
        
        /* harpoon voice lines */
        harpoonvc1: " Impalement from afar! Brilliant!",
        harpoonvc2: " Evil on a stick.",
        harpoonvc3: " Barbed missile hits its mark!",
        harpoonvc4: " Skewered!",
        harpoonvc5: " Spiked one!",
        harpoonvc6: " Shish kabob.",
        harpoonvc7: " You piss me off, you're gonna get the harpoon.",
        harpoonvc8: " Are we hunting whales?",
        harpoonvc9: " Cross harpooning a Deadite off my bucket list.",

        /* flamethrower voice lines */
        flamethrowervc1: " A fire-hurler -- my men must have one!",
        flamethrowervc2: " Just what I've always wanted!",
        flamethrowervc3: " Sometimes dreams come true.",
        flamethrowervc4: " Roasted!",
        flamethrowervc5: " Always wanted to try one of these.",
        flamethrowervc6: " Ah, how 'bout extra crispy?",
        flamethrowervc7: " Where you're going, you might as well be on fire. Flame on, evil!",
        flamethrowervc8: " Sorry man, you're fired.",
        flamethrowervc9: " Provider of the burning sensation.",

    /* Classes */
    leaderdesc: "Leaders have specific auras that improve their stats and the stats of nearby Survivors. They're also more resistant to fear.",
    warriordesc: "Warriors have more health and inflict more melee damage.",
    hunterdesc: "Hunters inflict more ranged weapon damage, can carry more ammo, and have slower stamina consumption.",
    supportdesc: "Support class Survivors start with a Shemp's Cola and an amulet, and can carry more Shemp's and amulets. If Shemp's or amulets are used, Survivors in your aura also gain the positive effects.",

    /* Perfil dos personagens */
    attributes: "Attributes",
    defense: "Defense",
    melee: "Melee weapons",
    range: "Ranged weapons",
    support2: "Team Assistance",

    /* Habilidades */
    abilities: "Abilities",
    specialabilities: "Special Abilities",
    showabilities: "Show Abilities",
    showprofile: "Show Profile",
    duration: "Duration",
    cooldown: "Cooldown",
    dismembermentdamage: "Dismemberment damage",
    balancebardamage: "Balance bar damage",
    ReloadSpeedIncrease: "Reload speed increase",
    FearReductionSpeed: "Fear Reduction Speed",
    PossessionCostIncrease: "Possession Cost Increase",
    DamageReduction: "Damage Reduction",
    EffectDuration: "Effect Duration",
    AuraEffectRange: "Aura Effect Range",
    InfernalEnergyReductionPerHit: "Infernal Energy Reduction Per Hit",
    InfernalEnergyCost: "Infernal Energy Cost",
    FearReduction: "Fear Reduction",
    ExtraDuration: "Extra Duration",
    DamageIncrease: "Damage Increase",
    HealthRestored: "Health Restored",
    ExplosionDamage: "Explosion Damage",
    ShieldBarRestored: "Shield Bar Restored",
    DamageRestoredAsHealth: "Damage Restored As Health",
    InfernalEnergyReduction: "Infernal Energy Reduction",
    batterylife: "Battery life",
    ImpactRadius: "Impact Radius",
    DamageDealtToNearbyEnemies: "Damage Dealt to Nearby Enemies",
    ExtraAmulets: "Extra Amulets",
    MaximumAmuletsIncrease: "Maximum Amulets Increase",
    TeammatesShieldBarRestored: "Teammates' Shield Bar Restored",
    BlastRadius: "Blast Radius",
    BalanceBarDamage: "Balance Bar Damage",
    FearResistance: "Fear Resistance",
    AuraEffectsImprovement: "Aura Effects Improvement",
    BalanceBarDamageToEliteUnits: "Balance Bar Damage to Elite Units",
    BalanceBarDamageToBossUnits: "Balance Bar Damage to Boss Units",
    MaximumCharge: "Maximum Charge",
    MaximumDamage: "Maximum Damage",
    MaxHealthRestored: "Max Health Restored",
    MaxStaminaRegeneration: "Max Stamina Regeneration",
    MaxCooldownReduction: "Max Cooldown Reduction",
    MaxDamageReduction: "Max Damage Reduction",
    ResistanceToPossession: "Resistance to Possession",
    InfernalEnergyPerSecond: "Infernal Energy Per Second",
    DamageTakenFromPossession: "Damage Taken From Possession",
    HealthRegenerationThreshold: "Health Regeneration Threshold",
    ExtraDamage: "Extra Damage",
    MaxQuickStudyBoosts: "Max Quick Study Boosts",
    AuraRange: "Aura Range",
    AuraEffect: "Aura Effect",
    FearReductionPerLeader: "Fear Reduction Per Leader",
    MeleeDamagePerWarrior: "Melee Damage Per Warrior",
    RangedDamagePerHunter: "Ranged Damage Per Hunter",
    CooldownSpeedIncreasePerSupport: "Cooldown Speed Increase Per Support",
    DamageReductionPerFamilyMember: "Damage Reduction Per Family Member",
    HealingIncreasePerNonFamilyMember: "Healing Increase Per Non-Famly Member",
    MaximumAmuletsIncrease: "Maximum Amulets Increase",
    MaximumShempsIncrease: "Maximum Shemps Increase",
    MaximumMatchsticksIncrease: "Maximum Matchsticks Increase",
    MaximumAmmoIncrease: "Maximum Ammo Increase",
    ExtraMetalScraps: "Extra Metal Scraps",
    DismembermentDamage: "Dismemberment Damage",
    MaximumHealth: "Maximum Health",
    ChanceAnAmuletDoenstBreak: "Chance an Amulet Doenst Break",
    DamageReflected: "Damage Reflected",
    HealthAndShieldBarLengthIncrease: "Health and Shield Bar Length Increase",
    HealingPerSecond: "Healing Per Second",
    TeammatesFearReduction: "Teammates Fear Reduction",
    TeammatesHealthRecovered: "Teammates Health Recovered",
    RangedDamageAsBleed: "Ranged Damage as Bleed",
    BleedingDuration: "Bleeding Duration",
    WeaponDamagePerSecond: "Weapon Damage Per Second",
    MaxBattleFrenzyBoosts: "Max Battle Frenzy Boosts",
    ExtraDamagePerSecond: "Extra Damage Per Second",
    DamagePerConsecutiveHit: "Damage Per Consecutive Hit",

    /* Ed */
    EdAbilityDescription: "When activated, this ability grants use of a unique flashlight that allows you to detect and temporarily disarm demon traps.",
    edab1: "Enduring Light",
    edab2: "Weapon Master: Crossbows",
    edab3: "The Collector",
    edabdc1: "Increases the battery life of your flashlight",
    edabdc2: "Crossbows have a faster reload speed and deal increased health, balance bar and dismemberment damage",
    edabdc3: "Increases the chance that defeated enemies will drop items; also improves the chance of finding creates of higher rarity",
    
    edspecialtitle1: "IT'S A TRAP",
    edspecialtitle2: "ENDURING LIGHT",
    edspecialtitle3: "WEAPON MASTER: CROSSBOWS",
    edspecialtitle4: "THE COLLECTOR",
    edspecialhability1: "When activated, this ability grants use of a unique flashlight that allows you to detect and temporarily disarm demon traps.",
    edspecialhability2: "Increases the battery life of your flashlight.",
    edspecialhability3: "Crossbows have a faster reload speed and deal increased health, balance bar and dismemberment damage.",
    edspecialhability4: "Increases the chance that defeated enemies will drop items; also improves the chance of finding crates of higher rarity.",

    /* Mia */
    MiaAbilityDescription: "When activated, Mia cannot be possessed but her fear level increases and cannot be decreased. However, when the ability deactivates, her fear level drops according to how many evil units she killed while it was active.",
    miaab1: "Fear Leads To Anger",
    miaab2: "Blood Rain",
    miaab3: "Weapon Master: Machete",
    miaabdc1: "When Mia's fear level reaches a specific threshold, her damage potential increases as her fear rises. The more scared she is, the more damage she deals.",
    miaabdc2: "A percentage of Mia's heavy attack damage is converted to prolonged bleeding damage.",
    miaabdc3: "The Machete has a faster attack speed and deals increased health, balance bar and dismembermemt damage.",
    miaspecialhability1: "When activated, Mia cannot be possessed but her fear level increases and cannot be decreased. However, when the ability deactivates, her fear level drops according to how many evil units she killed while it was active.",
    miaspecialhability2: "When Mia's fear level reaches a specific threshold, her damage potential increases as her fear rises. The more scared she is, the more damage she deals.",
    miaspecialhability3: "A percentage of Mia's heavy attack damage is converted to prolonged bleeding damage.",
    miaspecialhability4: "The Machete has a faster attack speed and deals increased health, balance bar and dismembermemt damage.",
    miaspecialtitle1: "Uncontrollable",
    miaspecialtitle2: "Fear Leads To Anger",
    miaspecialtitle3: "Blood Rain",
    miaspecialtitle4: "Weapon Master: Machete",

    /* David */
    DavidAbilityDescription: "Reduces fear for you and any teammates within the flame's aura. Evil units within the aura require and increased amount of Infernal Energy to possess.",
    davidab1: "Soda Pop",
    davidab2: "Weapon Master: Nail Gun",
    davidab3: "Boosted Beacon",
    davidabdc1: "When David drinks a Shemp's, he and all nearby Survivors take less damage for a limited time.",
    davidabdc2: "Nail guns have a faster reload speed and deal increased health, balance bar and dismemberment damage.",
    davidabdc3: "Increases the range of Beacon of Hope's aura and the Infernal Energy cost to maintain possession within the aura. Attacking a possessed evil unit within the aura reduces the demon's Infernal Energy.",
    davidspecialhability1: "Reduces fear for you and any teammates within the flame's aura. Evil units within the aura require and increased amount of Infernal Energy to possess.",
    davidspecialhability2: "When David drinks a Shemp's, he and all nearby Survivors take less damage for a limited time.",
    davidspecialhability3: "Nail guns have a faster reload speed and deal increased health, balance bar and dismemberment damage.",
    davidspecialhability4: "Increases the range of Beacon of Hope's aura and the Infernal Energy cost to maintain possession within the aura. Attacking a possessed evil unit within the aura reduces the demon's Infernal Energy.",
    davidspecialtitle1: "Beancon of Hope",
    davidspecialtitle2: "Soda Pop",
    davidspecialtitle3: "Weapon Master: Nail Gun",
    davidspecialtitle4: "Boosted Beacon",

    /* Lord Arthur */
    LordArthurAbilityDescription: "When activated, this ability increases the damage inflicted by your melee attacks and those of your nearby teammates, in addition to reducing fear levels; if Lord Arthur has a sword, he inflicts extra damage.",
    lordarthurab1: "Weapon Master: Melee Attacks",
    lordarthurab2: "Weapon Master: Sword",
    lordarthurab3: "Fuel the Fire",
    lordarthurabdc1: "You and all teammates within the aura's radius deal increased damage with melee attacks; start the match with a sword.",
    lordarthurabdc2: "The Sword has a faster attack speed and deals increased health, balance bar and dismemberment damage.",
    lordarthurabdc3: "If you perform a finisher while the Lord's Wrath is active, the ability lasts longer.",
    lordarthurspecialtitle1: "The Lord's Wrath",
    lordarthurspecialtitle2: "Weapon Master: Melee Attacks",
    lordarthurspecialtitle3: "Weapon Master: Sword",
    lordarthurspecialtitle4: "Fuel the Fire",
    lordarthurspecialhability1: "When activated, this ability increases the damage inflicted by your melee attacks and those of your nearby teammates, in addition to reducing fear levels; if Lord Arthur has a sword, he inflicts extra damage.",
    lordarthurspecialhability2: "You and all teammates within the aura's radius deal increased damage with melee attacks; start the match with a sword.",
    lordarthurspecialhability3: "The Sword has a faster attack speed and deals increased health, balance bar and dismemberment damage.",
    lordarthurspecialhability4: "If you perform a finisher while the Lord's Wrath is active, the ability lasts longer.",

    /* Ash Warrior */
    AshWarriorAbilityDescription: "When activated, this ability will grant you health restoration, fear reduction, increased damage dealing and reduction of damage received.",
    ashwarriorab1: "Shield Blast",
    ashwarriorab2: "Finish Strong",
    ashwarriorab3: "Weapon Master: Chainsaw",
    ashwarriorabdc1: "Each time your shield loses a bar, it triggers an explosion, damaging any nearby enemies.",
    ashwarriorabdc2: "After Ash kills an enemy with a finisher he recovers part of his shield bar.",
    ashwarriorabdc3: "The Chainsaw has a faster attack speed and deals increased health, balance bar and dismemberment damage.",
    ashwarriorspecialtitle1: "Wiseman's Potion",
    ashwarriorspecialtitle2: "Shield Blast",
    ashwarriorspecialtitle3: "Finish Strong",
    ashwarriorspecialtitle4: "Weapon Master: Chainsaw",
    ashwarriorspecialhability1: "When activated, this ability will grant you health restoration, fear reduction, increased damage dealing and reduction of damage received.",
    ashwarriorspecialhability2: "Each time your shield loses a bar, it triggers an explosion, damaging any nearby enemies.",
    ashwarriorspecialhability3: "After Ash kills an enemy with a finisher he recovers part of his shield bar.",
    ashwarriorspecialhability4: "The Chainsaw has a faster attack speed and deals increased health, balance bar and dismemberment damage.",

    /* Ash Support */
    ashsupportspecialtitle1: "Reassuring Presence",
    ashsupportspecialtitle2: "Alternative Healing",
    ashsupportspecialtitle3: "Marked Target: Damage",
    ashsupportspecialtitle4: "Marked Target: Healing",
    ashsupportspecialhability1: "When activated, this ability reduces fear levels for you and nearby teammates.",
    ashsupportspecialhability2: "Successful heavy melee attacks partially restore health for your and nearby teammates.",
    ashsupportspecialhability3: "Headshots mark a target for a limited time; during this period, follow up shots from you or your teammates deal additional damage.",
    ashsupportspecialhability4: "Headshots mark a target for a limited time; during this period, follow up shots from you or your teammates restore a percentage of the damage back to you as health.",

    /* Ash Hunter */
    ashhunterspecialtitle1: "Exorcist",
    ashhunterspecialtitle2: "Treasure Hunter",
    ashhunterspecialtitle3: "I'm the guy with the double-barrel",
    ashhunterspecialtitle4: "Weapon Master: Double-barrel",
    ashhunterspecialhability1: "Activating this ability exorcises the demon from any possessed Survivor or basic unit. If used on a possessed elite or boss unit, the ability drains some Infernal Energy from the demon.",
    ashhunterspecialhability2: "See supply crates through walls at close range.",
    ashhunterspecialhability3: "Start the match with the double-barrel.",
    ashhunterspecialhability4: "The Double-Barrel has a faster reload speed and deals increased health, balance bar and dismemberment damage.",

    /* Scotty */
    scottyspecialtitle1: "Thunder Thrust",
    scottyspecialtitle2: "Collateral Damage",
    scottyspecialtitle3: "Exposure Therapy",
    scottyspecialtitle4: "Weapon Master: Lumberjack Axe",
    scottyspecialhability1: "When activated, this explosive ability damages all enemies in the surrounding area.",
    scottyspecialhability2: "Your heavy melee attacks inflict additional damage to nearby enemies.",
    scottyspecialhability3: "Partially reduces your fear levels with every enemy you kill.",
    scottyspecialhability4: "The Lumberjack Axe has a faster attacks speed and deals increased health, balance bar and dismemberment damage.",

    /* Pablo */
    pablospecialtitle1: "Gift From El Brujo Especial",
    pablospecialtitle2: "Infernal Camouflage",
    pablospecialtitle3: "Legacy of El Brujo",
    pablospecialtitle4: "Shamanic Protection",
    pablospecialhability1: "Activate this ability to begin creating an amulet and then drop it to the ground on completion.",
    pablospecialhability2: "Demons are no longer able to detect you using Demon Vision. When using an amulet, nearby Survivors go undetected by the Demon Vision for a limited time.",
    pablospecialhability3: "Begin the match with an additional amulet. Also increases the maximum amount of amulets you can carry. When Pablo uses an amulet, nearby Survivors recover part of their shield bar.",
    pablospecialhability4: "Your shield bar will gradually recover over time until you have at least 1 full bar.",

    /* Ash Leader */
    ashleaderspecialtitle1: "Show Up And Blow Up",
    ashleaderspecialtitle2: "El Jefe",
    ashleaderspecialtitle3: "Old Friend",
    ashleaderspecialtitle4: "El Jefe Grande",
    ashleaderspecialhability1: "Active ability that generates an explosion, damaging enemies' balance bar.",
    ashleaderspecialhability2: "An aura that affects all survivors within range, increasing their fear resistance and the damage they inflict.",
    ashleaderspecialhability3: "Start the match with the chainsaw.",
    ashleaderspecialhability4: "Enhances your aura's effects when you perform a finisher or dismember an enemy.",

    /* Annie */
    anniespecialtitle1: "Hit 'em Where it Hurts",
    anniespecialtitle2: "Howitzer",
    anniespecialtitle3: "Haymaker",
    anniespecialtitle4: "Slugger",
    anniespecialhability1: "When activated, this ability increases ranged damage from Annie and any teammates who are near her.",
    anniespecialhability2: "You and all teammates within this aura's effect radius deal more damage with ranged weapons.",
    anniespecialhability3: "Attacks by you and your teammates within this aura's effect radius cause more damage to the balance bar of basic evil units.",
    anniespecialhability4: "Attacks by you and your teammates within this aura's effect radius cause more damage to the balance bar of elite and boss evil units.",

    /* Ruby */
    rubyspecialtitle1: "Lilith's Curse",
    rubyspecialtitle2: "Soul Eater",
    rubyspecialtitle3: "Anathema",
    rubyspecialtitle4: "Quick Study",
    rubyspecialhability1: "When activated, Ruby gradually consumes the accumulated souls to charge her unique ability. If deactivated or when she runs out of souls, Ruby will trigger a deadly blast that damages evil units within range and heal Survivors nearby.",
    rubyspecialhability2: "Ruby regenerates health up to a certain threshold. Being a Dark One, she can't collect or use an amulet. In return, she absorbs the souls of evil units that die within her aura, improving its effects.",
    rubyspecialhability3: "Increases the fear threshold and Infernal Energy cost at which Ruby can be possessed. Additionally, it reduces the damage taken when the possession ends and increases Ruby's Soul Eater health regeneration.",
    rubyspecialhability4: "Killing an evil unit with a melee weapon increases Ruby's melee damage. Conversely, killing an evil unit with a ranged weapon increases her ranged damage.",

    /* Brock */
    brockspecialtitle1: "All Eyes on Me",
    brockspecialtitle2: "Life of the Party",
    brockspecialtitle3: "Blood Ties",
    brockspecialtitle4: "I Am The Manager",
    brockspecialhability1: "When activated, this ability provides immunity to Knock Backs and increases the range of your aura. In turn, teammates within range enhance the effects of Brock's Life of the Party.",
    brockspecialhability2: "The Effects of Brock's aura are influenced by the class of his teammates.",
    brockspecialhability3: "The Effects of Brock's aura vary depending on whether his teammates are member of the Williams family.",
    brockspecialhability4: "Increases the maximum amount of Shemp's Cola, ammo, amulets, and matches Brock can carry.",

    /* Blacksmith */
    blacksmithspecialtitle1: "Avenging Anvil",
    blacksmithspecialtitle2: "Weapon Master: Melee",
    blacksmithspecialtitle3: "Tough as Nails",
    blacksmithspecialtitle4: "Rough and Ready",
    blacksmithspecialhability1: "When activated, the Blacksmith fuses metal scraps to forge a random weapon. The more metal scraps you own, the higher your chance of fashioning a high-quality weapon.",
    blacksmithspecialhability2: "Melee weapons have a faster attacks speed and deal increases health, balance bar, and dismemberment damage. In return, the Blacksmith  is unable to use ranged weapons.",
    blacksmithspecialhability3: "Increases the maximum health of the Blacksmith.",
    blacksmithspecialhability4: "When using an Amulet, the Blacksmith and nearby Survivors have their damage increased for a limited time. If you're lucky, the amulet might not break, so you can keep using it!",

    /* Henry */
    henryspecialtitle1: "Unstoppable",
    henryspecialtitle2: "Shields up",
    henryspecialtitle3: "Rebound",
    henryspecialtitle4: "Battle Hardened",
    henryspecialhability1: "Activating this ability temporarily prevents damage to health or shield.",
    henryspecialhability2: "Start the match with an additional shield bar.",
    henryspecialhability3: "If you have any shield, reflects a percentage of the damage you receive back onto your attacker.",
    henryspecialhability4: "Increases maximum health and shield bar length.",

    /* Cheryl */
    cherylspecialtitle1: "Healing Touch",
    cherylspecialtitle2: "Cola Coaster",
    cherylspecialtitle3: "Contact Courage",
    cherylspecialtitle4: "Contact Healing",
    cherylspecialhability1: "Activate this ability to create a healing zone for you and your teammates.",
    cherylspecialhability2: "Carry more Shemp's Cola and start the match with an extra one in your inventory.",
    cherylspecialhability3: "Drinking a Shemp's Cola partially reduces your fear and the fear of nearby teammates.",
    cherylspecialhability4: "When you drink a Shemp's Cola, Cheryl and nearby teammates gain an increased amount of health.",

    /* Kelly */
    kellyspecialtitle1: "Slipshot",
    kellyspecialtitle2: "Weapon Master: Meat Hammer",
    kellyspecialtitle3: "Countershot",
    kellyspecialtitle4: "Battle Frenzy",
    kellyspecialhability1: "When activated, you dodge without using stamina and your ranged attacks cause bleeding damage to your target for a short period.",
    kellyspecialhability2: "The Meat Hammer has a faster attack speed and deals increased health, balance bar and dismemberment damage.",
    kellyspecialhability3: "Your next ranged attack after a successful dodge inflicts bleeding damage on your target for a short time.",
    kellyspecialhability4: "Increases the amount of melee damage you deal the longer you are in sustained combat.",

    /* Amanda */
    amandaspecialtitle1: "Ammo For Days",
    amandaspecialtitle2: "Trusty Sidearm",
    amandaspecialtitle3: "Weapon Master: Pistol",
    amandaspecialtitle4: "Accuracy Counts",
    amandaspecialhability1: "When activated, this ability allows you to temporarily fire your ranged weapons without expending any ammunition.",
    amandaspecialhability2: "Start the match with a pistol.",
    amandaspecialhability3: "The Pistol has a faster reload speed and deals increases health, balance bar and dismemberment damage.",
    amandaspecialhability4: "Damage dealt by your ranged weapons increases with each consecutive hit.",

    /* Pontos Fortes */
    edstrength: "Since he's a hunter, he has a lot of stamina.",
    kellystrength: "Since she's a hunter, he has a lot of stamina.",

    miastrength: "She deals the most damage in the game.",

    davidstrength: "It is the only useful, and strong, Support in the book.",

    lordarthurstrength: "He can reduce his fear on his own.",

    ashwarriorstrength: "Earn a shield bar by performing finisher on demons.",

    ashsupportstrength: "He is able to lower his own level of fear.",
    ashsupportstrength2: "He can heal himself by landing heavy attacks on demons.",

    scottystrength: "He has mastery over the game's most powerful melee weapon.",

    pablostrength: "He can create amulets.",

    rubystrength: "She can automatically heal herself up to about 35%–40% of her health thanks to her “Soul Eater” ability, and she also can heal herself using her other ability, “Lilith's Curse.”",
    rubystrength2: "Thanks to the Stamina Regeneration bonus from her Aura, Ruby has reasonably good Stamina.",

    brockstrength: "He can carry 5 Shemps, 5 amulets, 5 matches, and +15 rounds of ammunition.",
    blacksmithstrength: "He is a master of all melee weapons.",
    blacksmithstrength2: "He’s in great health! The Support has 1.375 health, but the Blacksmith, thanks to his “Tough as Nails” ability, has +400 health, so he has a total of 1.775 health, surpassing the Warriors' health (1.630), which is the highest of all.",

    henrystrength: "He has the highest health in the game! Warrior has 1.630 health; Henry has +10% health (163) or 12.5% [P1] (203.75) due to his “Battle Hardened” ability, so in total he has 1.793 health, and if he has prestige, he has 1.833.",

    /* Pontos Fracos */
    weaknesses: "Weaknesses",
    edweak1: "He has low health because he is a Hunter.",
    kellyweak1: "She has low health because she is a Hunter.",

    miaweak1: "Her fear rises very quickly, so you need to keep a constant eye on her fear level so the demon doesn't know where you are.",

    davidweak1: "He have mastery with of a terrible weapon that deals little damage and uses up a lot of ammunition.",

    lordarthurweak1: "The sword is difficult to handle.",

    ashwarriorweak1: "Because he's a Warrior, he has low stamina.",

    ashsupportweak1: "Heavy attacks are slow, so your teammates can kill the demons, or land a finisher, before you land your attack and heal everyone.",

    scottyweak1: "His special ability is terrible.",

    pabloweak1: "He's weak at the book.",

    rubyweak1: "She can't control when her ability will explode, so the ability is often wasted.",
    blacksmithweak1: "He cannot carry ranged weapons.",
    blacksmithweak2: "He can't choose which weapon to craft, nor can he even choose whether it will be a melee or ranged weapon, so he might spend a lot of time collecting scrap only to end up crafting a weapon that's either bad or useless to anyone.",
    blacksmithweak3: "He spends a lot of time collecting scrap and can only craft one legendary weapon during the match. He might be able to craft one more legendary weapon, but only if the match goes on for a long time, there are plenty of demons to kill, and he spends time collecting scrap.",

    brockweak1: "He has the lowest Stamina of all the leaders and possibly of all the characters.",

    
    
    /* General tips */
    generaltips: "General Tips",
    geraltip1: "If you get in a car or shoot, the Demon will be able to see your location, so never do that at the start of the match! Only do that once you’ve collected all the map pieces and are already at the Dagger/Page.",
    geraltip2: "Hurry up and complete the objectives. As soon as the match starts, head straight for the map pieces and pick up items along the way, but keep moving toward the map pieces. The longer you take, the stronger the Demon will become, and the stronger it gets, the worse it will be for you and your team.",
    geraltip3: "If the Demon is weak, two people can make the Dagger and two can make the Page at the same time, so the game ends faster. This nerfs the Demon, and it won’t know what to do (since it has to decide which one to go for). You can try this with an average Demon, but you have to be careful (don’t do this with a strong one!).",
    geraltip4: "If the Demon possesses one of your teammates, drop your weapon and start punching him, because you’ll have incredible speed, you’ll keep hitting him nonstop, and he won’t be able to do a thing! But this isn't a foolproof method, and you have to get the timing right.",
    geraltip5: "If you're using a fast weapon—like a machete, syringe, pickaxe, etc.—and your fear level is high, drop it on the ground; otherwise, the Demon will possess you and attack your teammates so quickly that they won't be able to do anything and will fall (at least in the Dagger/Page, because the Demon will have a lot of infernal energy).",
    geraltip6: "Unlike what others do, don't throw your melee weapon on the ground if your fear level is high, because otherwise the Demon will possess you and punch your teammates—and there's no way to dodge that, so they'll either die or lose a lot of health!",
    geraltip7: "Against Demons that are easy to kill, such as Eligos and Baal, use fast weapons like a pickaxe, machete, knife, etc., and against strong/tough demons like Evil Ash and Henrietta, use powerful weapons like an axe, sledgehammer, etc.",
    geraltip8: "The one responsible for killing the Flutist is the Support, or else the Leader. The Warrior is the team’s main source of strength, so he can’t stray from the objective under any circumstances, and the Hunter is the second strongest, sometimes even stronger than the Warrior, so he can’t stray either, even though he has more stamina and can kill the Flutist from a distance.",
    geraltip9: "The Warrior has the highest health in the game, while the Hunter has the lowest health in the game. Leader = 1.375 HP. Warrior = 1.630 HP. Hunter = 950 HP. Support = 1.375 HP.",
    geraltip10: "Even if you're not a Support, if you have a Hunter on your team, gather ammo to help him out.",
    geraltip11: "To make it easier to pick up ammo, grab a weapon—that way, you’ll automatically pick up at least one type of ammo whenever you walk past it, which will save you time and effort.",
    geraltip12: "Don't turn your back on a possessed Deadite that's attacking you in the middle of nowhere, because you won't be able to see when he's about to strike so you can dodge it—you'll just take a beating and might die without being able to do anything about it. Plus, other Deadites might appear behind you, and you won't even know who's attacking you or when to dodge.",
    geraltip13: "There are Demon glitches, and many players use them—like the Witch’s infinite energy glitch—so be careful.",
    geraltip14: "If you’ve fallen into a trap while trying to get somewhere, don’t take a different route, or you might fall into another trap. This seems to be a natural instinct for players—everyone does it—but you shouldn’t do it, or you’ll fall into several traps. You have to go back the same way you were going when you fell into the trap, because there won’t be any more traps there—you’ve already cleared the path.",
    geraltip15: "Learn each Demon/Deadite’s attack pattern so you can dodge at the right moment! Some attack faster, others slower; some use close-range attacks, others long-range; some have a short sequence, while others have a sequence with multiple attacks. And pay attention to what type of attack (normal or heavy) and sequence the Demon player is using.",
    geraltip16: "To drop all your ammunition at once, press the R button.",
    geraltip17: "Baal can set traps to go off wherever he wants, and he usually places them in front of you, so keep an eye out for them. If you’re running, zigzag to avoid the traps he’ll set—because he will.",
    geraltip18: "Neither the Support nor the Hunter (who can't shoot at the start) is very strong in melee combat, so help them if Deadites are attacking them and you're a Warrior or a Leader.",
    geraltip19: "When the Boss dies, he drops a Shemp's Cola or a Amulet.",

    /* DEMONS */

    /* Dicas Gerais Demônio*/
      demongeneraltip1: "Summoning the Boss doesn't cost any inernal energy; it only costs infernal energy to keep him active.",
      demongeneraltip2: "Survivors can do glitches, such as running while using Shemp's/special ability or attacking nonstop, so be careful.",
      demongeneraltip3: "You'll see that it all depends on the book. There are weak players who lose easily in every objective but manage to destroy the book and win the match. So focus on a build for that—in other words, focus on increasing your units' health and damage.",
      demongeneraltip4: "When the Boss dies, he drops a Shemp's cola or an amulet, so if you see that your boss is about to die, move away and hide so the Survivors don't see you and take the healing item.",
      demongeneraltip5: "Destroy all nearby cars immediately when Survivors activate the Dagger or the Page. Prioritize destroying the cars before attacking them. There are untouchable cars, as they only spawn when a survivor gets close. If one of these cars is near the objective, you can possess a survivor and take them to the car to spawn it, then just destroy it. If it’s not nearby, don’t even go after the survivors because they’ll take the car and escape, so focus on setting traps at the next objective.",
      demongeneraltip6: "Demons can place Proximity Portals, which are invisible portals that activate when a Survivor gets close, and they don’t disappear over time or with distance (they'll only disappear if you place new ones somewhere else; demons can place 1 basic proximity portal and 1 elite one, while only Baal can place 2 basic portals). These portals are perfect for placing at objectives as traps for when Survivors arrive, or on the body of a dead or downed Survivor. That way, in addition to the units that will emerge from these portals, you can also place more regular portals, ensuring there are plenty of demons for the Survivors to deal with. And Proximity Portals consume less infernal energy to deploy.",

      /* Eligos */
      EligosBio: "Eligos can be called a lot of things, but a 'minor demon' is not one of them. In addition to the ability to throw rocks with his mind, he wields the telekinetic power to temporarily stun all nearby Survivors. He's also invisible when moving, so good luck stopping him.",
      EligosAbility: "Units you possess have more health, deal more damage, and their attacks increase fear in their targets. Additionally, possessed evil units inflict bleeding damage.",
      EligosAb1: "Telekinetic Surge",
      EligosAb2: "Casting Stones",
      EligosAb3: "Psychic Squeeze",
      EligosAbInfo1: "Eligos uses telekinetic power to immobilize nearby Survivors.",
      EligosAbInfo2: "Eligos launches rocks at Survivors.",
      EligosAbInfo3: "Eligos use telekinesis to immobilize and damage a Survivor. This attack cannot be dodged. To break the hold, other Survivors must attack Eligos.",

    edbio: "As a relic hunter, Associate Professor Ed Getley understands the importance of a flashlight. Ed's flashlight batteries last longer and his active ability allows him to use a special flashlight to detect demonic traps and disarm them. Ed has a knack for finding higher quality weapons and his mere presence provides this advantage to all team members in a match. If that isn't enough, the guy is also a crossbow master.",
    miabio: "Mia Allen has vowed to stay in control. Not only has she mastered the machete, but she's learned to channel her terror into strength. She has the ability to increase her own fear level, making her invulnerable to possession and allowing her to deal greater damage as that level rises. Enemies fear her heavy attacks because a percentage of the damage they inflict is automatically converted to prolonged bleeding.",
    davidbio: "David Allen hasn't always been there for his loved ones. This time, he's through running away. His bolstered courage is symbolized by the ability to light an improvised bonfire that both reduces the fear of other Survivors and weakens the demon's ability to possess them.",
    lordarthurbio: "Lord protector of Castle Kandar, Arthur is an extraordinarily inspiring leader. He automatically increases the melee damage dealt by any nearby Survivors. If Arthur decides to fully unleash his wrath, comrades who are close at hand experience an even greater boost in melee damage dealt and a reduction of fear.",
    ashwarriorbio: "He had the chance to be king. Instead, this Ash is back from the middle ages to save the world from evil. Exceptionally resilient in combat, he can partially regenerate his shield when delivering finisher attacks. Once depleted, his shield explodes, damaging nearby enemies. He's a master of the chainsaw, but, if all else fails, he can drink the Wiseman's potion for a boost.",
    ashsupportbio: "This fresh-faced Ash is always looking out for his crew. His active skill reduces the fear level of nearby Survivors and a portion of the damage caused by his heavy melee attacks always grants healing to nearby teammates. his head shots also mark their targets so the next Survivor to hit this enemy deals extra damage and receives some healing.",
    ashhunterbio: "After losing the love of his life to the forces of darkness, this Ash soon found a new love: his double-barrel. He begins every match with it and can wield it more effectively than anyone else on the planet. His experience has granted him the ability to sense nearby supply crates through walls and a unique skill which allows him to expel the demon from any nearby human or Deadite.",
    scottybio: "Whether it's to crack a joke or kill a Deadite, Ash's best friend Scotty is always down! A master with a lumberjack axe, Scotty's heavy melee attacks cause splash damage to surrounding enemies and his fear levels are reduced with each kill. He possesses a unique skill which can unleash a devastating blast that damages all enemies around him with a single thrust.",
    pablobio: "As El Brujo Especial, Pablo is gifted in the shamanic arts. His power makes him invisible to the Kandarian's Demon Vision. He begins each match with an amulet, regenerates shield when out of combat, and can create a new amulet with the use of his unique skills.",
    ashleaderbio: "This Ash has been kicking Evil's butt for more than thirty years and with that comes an aura of leadership. Nearby Survivors benefit from being able to deal more damage and are more resistant to fear. The effects of this aura are temporarily enhanced when Ash performs a finishing move or inflicts dismemberment. He starts every match with his trusty chainsaw, and his unique skill unleashes a blast that reduces the balance bar of nearby enemies.",
    anniebio: "Daughter of Professor Raymond Knowby, Annie understands the Evil unleashed by the Necronomicon and she knows what's required to defeat it. Other Survivors deal increased ranged weapon and balance bar damage when in her presence.",
    rubybio: "Ruby has a dream, commanding the powers of darkness. And she's bound to slay her way to the top. This Dark One enslaves the souls of those killed within her aura to increase her power. To top it off, she can make them go boom, healing her teammates and eradicating the evil units nearby.",
    brockbio: "It's true Brock Williams is a seedy old man with major boundary issues, but he knows a thing or two about controlling auras. Brock can modify the effect of his aura, depending on the class of his fellow Survivors. Plus, his baggy cargo pants can carry an insane amount of goodies — admittedly the only reason you'd go near his baggy cargo pants. Once he uses his active skill, the more Survivors nearby, the more powerful his aura grows.",
    blacksmithbio: "Good luck finding someone as skilled in ironwork as Kandar's Blacksmith! This artisan can craft all sorts of sophisticated weapon from little more than metal scraps. He knows how to wield them too - wait till you see him with a melee weapon in hand.",
    henrybio: "The Duke of Shale and Lord of the Northlands, Henry the Red is a robust warrior who feels most at home fighting on the front lines. He's got increased health and shield capacity and an active ability that makes him temporarily invulnerable to damage. If that's not tough enough, any enemy who dares strike him pays for its insolence with automatic damage in return.",
    cherylbio: "A specialist in the art of healing, Ash's little sister Cheryl is able to reduce fear levels and restore some health to nearby Survivors whenever she drinks a Shemp's Cola. She starts every match with a Shemp's in her inventory and has an increased carrying capacity for them as well. She has a unique skill that allows her to create a healing zone that restores health to all nearby Survivors over time.",
    kellybio: "An agile and ruthless Hunter, Kelly becomes more dangerous the longer she's engaged in melee combat. Combine that with her mastery of the meat hammer and Deadites aren't safe anywhere near her. Also a deft shot, Kelly has the ability to inflict bleeding damage from any ranged attack after she dodges. Her unique skills grant her the temporary ability to dodge without consuming stamina and inflict bleeding damage with all ranged attacks.",
    amandabio: "No one wields a pistol like Detective Fisher. In her hands, it has increased attack speed and deals more health, balance bar and dismemberment damage. She begins each match with her trusty sidearm, and every consecutive hit she makes with any ranged weapon increases the damage of the following hit. With her unique active skill, Amanda can fire any ranged weapon without consuming ammunition for a limited time.",

  },

  /* SPANISH */
  es: {
    subtitle: "Consejos y Estrategias",
    survivors: "Supervivientes",
    demons: "Demonios",
    classes: "Clases",
    characters: "Personajes",
    leader: "Líder",
    warrior: "Guerrero",
    hunter: "Cazador",
    support: "Apoyo",

    edbio: "Como cazador de reliquias, el profesor asociado Ed Getly es consciente de la importancia de una linterna. Las pilas de la linterna de Ed duran más, y su habilidad activa le permite utilizar una linterna especial para detectar y desactivar trampas demoníacas. Tiene un don especial para encontrar armas de mayor calidad y, con solo estar cerca, otorga esta ventaja a todos los miembros del grupo. Por si fuera poco, también es un experto en ballestas."

  }

};

// Traduções do menu //
if (typeof menuTranslations !== "undefined") {
    Object.assign(translations.pt, menuTranslations.pt);
    Object.assign(translations.en, menuTranslations.en);
    Object.assign(translations.es, menuTranslations.es);
}

// Traduções do bonus //
if (typeof bonusTranslations !== "undefined") {
    Object.assign(translations.pt, bonusTranslations.pt);
    Object.assign(translations.en, bonusTranslations.en);
    Object.assign(translations.es, bonusTranslations.es);
}

// Traduções das caixas //
if (typeof cratesTranslations !== "undefined") {
    Object.assign(translations.pt, cratesTranslations.pt);
    Object.assign(translations.en, cratesTranslations.en);
    Object.assign(translations.es, cratesTranslations.es);
}

// Traduções do glossário //
if (typeof glossaryTranslations !== "undefined") {
    Object.assign(translations.pt, glossaryTranslations.pt);
    Object.assign(translations.en, glossaryTranslations.en);
    Object.assign(translations.es, glossaryTranslations.es);
}

// Traduções das dicas sobreviventes //
if (typeof survivorstipsTranslations !== "undefined") {
    Object.assign(translations.pt, survivorstipsTranslations.pt);
    Object.assign(translations.en, survivorstipsTranslations.en);
    Object.assign(translations.es, survivorstipsTranslations.es);
}

// Traduções das classes //
if (typeof classesTranslations !== "undefined") {
    Object.assign(translations.pt, classesTranslations.pt);
    Object.assign(translations.en, classesTranslations.en);
    Object.assign(translations.es, classesTranslations.es);
}

// Traduções dos demônios //
if (typeof demonsTranslations !== "undefined") {
    Object.assign(translations.pt, demonsTranslations.pt);
    Object.assign(translations.en, demonsTranslations.en);
    Object.assign(translations.es, demonsTranslations.es);
}

// Traduções das dicas demônios //
if (typeof demonstipsTranslations !== "undefined") {
    Object.assign(translations.pt, demonstipsTranslations.pt);
    Object.assign(translations.en, demonstipsTranslations.en);
    Object.assign(translations.es, demonstipsTranslations.es);
}

// Traduções dos dark ones spawns //
if (typeof darkonesTranslations !== "undefined") {
    Object.assign(translations.pt, darkonesTranslations.pt);
    Object.assign(translations.en, darkonesTranslations.en);
    Object.assign(translations.es, darkonesTranslations.es);
}
// --------------------------------------------------------- //

function applyLang() {
  const lang = localStorage.getItem("lang") || "en"; // Lingua padrão "en" (english)

  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");

    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // traduz o placeholder do glossário //
  document.querySelectorAll("[data-lang-placeholder]").forEach(el => {

        const key = el.getAttribute("data-lang-placeholder");

        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }

    });
  // fim da tradução do placeholder do glossário //
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang();
});