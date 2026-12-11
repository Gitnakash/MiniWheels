// ============================================================
// PÁGINAS DOS LOTES (pasta TodosLotes)
// ============================================================

// CARRINHOS DE CADA LOTE
// Cada carrinho é um array com [nome do modelo, nome do arquivo da imagem, radidade (se tiver)].
// A imagem fica em src/assets/GaleriaLote?2026 (a letra do lote é o ?  -  No ano de 2026 possuem 15 lotes totais ABCDEFGHJKLMNPQ).

const lotesCarrinhos = {

  A: [
    ["Drift-Ender", "DriftEnder.jpg", "super"],
    ["Buick Regal GNX", "BuickRegalGNX.png", "thunt"],
    ["'69 Dodge Charger Daytona", "69DodgeChargerDaytona.jpg"],
    ["'59 Chevy Impala", "59ChevyImpala.jpg"],
    ["'20 Jeep Gladiator", "20JeepGladiator.jpg"],
    ["Barbie Dream Camper", "BarbieDreamCamper.jpg"],
    ["Batmobile", "Batmobile.jpg"],
    ["Rodger Dodger", "RodgerDodger.jpg"],
    ["Deora II", "DeoraII.jpg"],
    ["Carbonator", "Carbonator.jpg"],
    ["Track Ripper", "TrackRipper.jpg"],
    ["Porsche 911 Carrera T", "Porsche911CarreraT.jpg"],
    ["Pass 'N Go", "PassNGo.jpg"],
    ["Instant Boost", "InstantBoost.jpg"],
    ["Bounce'N Bass", "BounceNBass.jpg"],
    ["Maserati Shamal", "MaseratiShamal.jpg"],
    ["Gordon Murray Automotive T.33", "GordonMurrayAutomotiveT33.jpg"],
    ["2018 Honda Civic Type R", "2018HondaCivicTypeR.jpg"],
    ["'16 Lamborghini Centenario Roadster", "16LamborghiniCentenarioRoadster.jpg"],
    ["2020 Ford Mustang Shelby GT500", "2020FordMustangShelbyGT500.jpg"],
    ["Ford Mustang Mach-E 1400", "FordMustangMachE1400.jpg"],
    ["Solar Reflex", "SolarReflex.jpg"],
    ["RD-06", "RD06.jpg"],

  ],

  B: [
    ["Ford Mustang GTD", "FordMustangGTD.jpg", "super"],
    ["92 Dodge Viper RT", "92DodgeViperRT.png", "thunt"],
    ["'83 Chevy Silverado", "83ChevySilverado.jpg"],
    ["'70 Dodge Hemi Challenger", "70DodgeHemiChallenger.jpg"],
    ["Purple Passion", "PurplePassion.jpg"],
    ["'47 Chevy Fleetline", "47ChevyFleetline.jpg"],
    ["Porsche Taycan Turbo S", "PorscheTaycanTurboS.jpg"],
    ["Cupra e-Racer", "CupraERacer.jpg"],
    ["24/Seven", "24Seven.jpg"],
    ["Braille Racer", "BrailleRacer.jpg"],
    ["Haulerback", "Haulerback.jpg"],
    ["Raijin Express", "RaijinExpress.jpg"],
    ["Roller Toaster", "RollerToaster.jpg"],
    ["Wattzup", "Wattzup.jpg"],
    ["5 Alarm", "5Alarm.jpg"],
    ["X-Steam", "XSteam.jpg"],
    ["Ferrari SF90 Stradale", "FerrariSF90Stradale.jpg"],
    ["McLaren Formula 1 Team", "McLarenFormula1Team.jpg"],
    ["McMurtry Spéirling", "McMurtrySpeirling.jpg"],
    ["Bugatti Bolide", "BugattiBolide.jpg"],
    ["HW K.I.T.T. Concept", "HWKITTConcept.jpg"],
    ["Monster High Ghoul Mobile", "MonsterHighGhoulMobile.jpg"],
    ["Optimus Prime", "OptimusPrime.jpg"],
    ["Pagani Zonda Cinque", "PaganiZondaCinque.jpg"],
    ["Drift Box", "DriftBox.jpg"],
    ["High-Tail Chaser", "HighTailChaser.jpg"],
    ["Mazda MX-5 Miata", "MazdaMX5Miata.jpg"],
    
  ],

  C: [
    ["Ferrari F40 Competizione", "FerrariF40Competizione.jpg", "super"],
    ["Electro Silhouette", "ElectroSilhouette.jpg", "thunt"],
    ["La Liebre", "LaLiebre.jpg"],
    ["Austin Mini Cooper S", "AustinMiniCooperS.jpg"],
    ["Ferrari 365 GTB4 Competizione", "Ferrari365GTB4Competizione.jpg"],
    ["Optimus Prime", "OptimusPrime.jpg"],
    ["Ford Mustang GTD", "FordMustangGTD.jpg"],
    ["Porsche 911 Turbo Cabriolet", "Porsche911TurboCabriolet.jpg"],
    ["McLaren W1", "McLarenW1.jpg"],
    ["Lotus Cortina", "LotusCortina.jpg"],
    ["'17 Audi RS 6 Avant", "17AudiRS6Avant.jpg"],
    ["Corvette Grand Sport", "CorvetteGrandSport.jpg"],
    ["Mazda RX-7", "MazdaRX7.jpg"],
    ["Datsun 240Z", "Datsun240Z.jpg"],
    ["'76 Chevy Chevette", "76ChevyChevette.jpg"],
    ["'67 Camaro", "67Camaro.jpg"],
    ["Volvo 240 Drift Wagon", "Volvo240DriftWagon.jpg"],
    ["Lucid Air", "LucidAir.jpg"],
    ["Mercedes-Benz Unimog 1300L", "MercedesBenzUnimog1300L.jpg"],
    ["The Dark Knight Batmobile", "TheDarkKnightBatmobile.jpg"],
    ["'69 Chevelle", "69Chevelle.jpg"],
    ["Decidedly Go", "DecidedlyGo.jpg"],
    ["Quick Chat", "QuickChat.jpg"],
    ["Donut Drifter", "DonutDrifter.jpg"],
    ["Dessert Drifter", "DessertDrifter.jpg"],
  ],

  D: [
    ["'64 Impala", "64Impala.jpg", "super"],
    ["Hot Wheengs", "HotWheengs.jpg", "thunt"],
    ["Ferrari 12Cilindri", "Ferrari12Cilindri.jpg"],
    ["Toyota Prius Custom", "ToyotaPriusCustom.jpg"],
    ["VW ID. Buzz Bomb", "VWIDBuzzBomb.jpg"],
    ["X-Cceleron", "XCceleron.jpg"],
    ["Visa Cash App Racing Bulls Formula One Team", "VisaCashAppRacingBullsFormulaOneTeam.jpg"],
    ["'96 Porsche Carrera", "96PorscheCarrera.jpg"],
    ["LB-Works Lamborghini Huracán Coupé", "LBWorksLamborghiniHuracanCoupe.jpg"],
    ["Nissan Skyline 2000 GT-R", "NissanSkyline2000GTR.jpg"],
    ["2023 Nissan Z", "2023NissanZ.jpg"],
    ["1985 Honda CR-X", "1985HondaCRX.jpg"],
    ["Renault Espace F1", "RenaultEspaceF1.jpg"],
    ["'16 Cadillac ATS-V R", "16CadillacATSVR.jpg"],
    ["Pass'N Gasser", "PassNGasser.jpg"],
    ["Feline Lucky", "FelineLucky.jpg"],
    ["Coupé Clip", "CoupeClip.jpg"],
    ["Polestar TRX", "PolestarTRX.jpg"],
    ["Twin Dorado", "TwinDorado.jpg"],
    ["Hako Type D", "HakoTypeD.jpg"],
    ["El Segundo Coupe", "ElSegundoCoupe.jpg"],
    ["Cruise Bruiser", "CruiseBruiser.jpg"],
    ["Supercharged", "Supercharged.jpg"],
    ["Hoto Roto", "HotoRoto.jpg"],
    ["Voltage Spike", "VoltageSpike.jpg"],
    ["Rapid Pulse", "RapidPulse.jpg"],
    ["Birthday Burner", "BirthdayBurner.jpg"],
  ],

  E: [
    ["'87 Ford Sierra Cosworth", "87FordSierraCosworth.jpg", "super"],
    ["Cone Shaker", "ConeShaker.jpg", "thunt"],
    ["Maserati Tipo 61", "MaseratiTipo61.jpg"],
    ["Custom 2020 Honda e", "Custom2020HondaE.jpg"],
    ["Custom '66 Toronado", "Custom66Toronado.jpg"],
    ["Eggshelleracer", "Eggshelleracer.jpg"],
    ["'64 Dodge 330", "64Dodge330.jpg"],
    ["The Simpsons Family Car", "TheSimpsonsFamilyCar.jpg"],
    ["1966 Bat Boat", "1966BatBoat.jpg"],
    ["'17 Pagani Huayra Roadster", "17PaganiHuayraRoadster.jpg"],
    ["Corvette C7 Z06", "CorvetteC7Z06.jpg"],
    ["'89 Mazda Savanna RX-7 FC3S", "89MazdaSavannaRX7FC3S.jpg"],
    ["Mazda RX-3", "MazdaRX3.jpg"],
    ["'85 Honda City Turbo II", "85HondaCityTurboII.jpg"],
    ["2019 Audi R8 Spyder", "2019AudiR8Spyder.jpg"],
    ["'68 Dodge Dart", "68DodgeDart.jpg"],
    ["'70 Chevelle SS Wagon", "70ChevelleSSWagon.jpg"],
    ["Mazda RX-3", "MazdaRX3Tooned.jpg"],
    ["Long Bloc", "LongBloc.jpg"],
    ["Time Shifter", "TimeShifter.jpg"],
    ["Kei Swap", "KeiSwap.jpg"],
    ["Pedal Driver", "PedalDriver.jpg"],
    ["Erikenstein Rod", "ErikensteinRod.jpg"],
  ],

  F: [
    ["Honda Civic Custom", "HondaCivicCustom.jpg", "super"],
    ["2016 Ford GT Race", "2016FordGTRace.jpg", "thunt"],
    ["8 Crate", "8Crate.jpg"],
    ["Bounce'N Bass", "BounceNBass.jpg"],
    ["Instant Boost", "InstantBoost.jpg"],
    ["Screamliner", "Screamliner.jpg"],
    ["Deora II", "DeoraII.jpg"],
    ["Bone Shaker", "BoneShaker.jpg"],
    ["Mid Mill", "MidMill.jpg"],
    ["Flippin Fast", "FlippinFast.jpg"],
    ["RD-06", "RD06.jpg"],
    ["Bullet Proof", "BulletProof.jpg"],
    ["Solar Reflex", "SolarReflex.jpg"],
    ["Ferrari F1", "FerrariF1.jpg"],
    ["Deora Too'nd", "DeoraToond.jpg"],
    ["Vairstrike", "Vairstrike.jpg"],
    ["'98 Honda Prelude", "98HondaPrelude.jpg"],
    ["2020 Ford Mustang Shelby GT500", "2020FordMustangShelbyGT500.jpg"],
    ["'20 Dodge Charger Hellcat", "20DodgeChargerHellcat.jpg"],
    ["2018 Honda Civic Type R", "2018HondaCivicTypeR.jpg"],
    ["Barbie Dream Camper", "BarbieDreamCamper.jpg"],
    ["2024 Aston Martin Vantage GT3", "2024AstonMartinVantageGT3.jpg"],
  ],

  G: [
    ["Custom Otto", "CustomOtto.jpg", "super"],
    ["2 Jet Z", "2JetZ.jpg", "thunt"],
    ["'33 Ford Lo Boy", "33FordLoBoy.jpg"],
    ["'41 Willys", "41Willys.jpg"],
    ["Classic '55 Nomad", "Classic55Nomad.jpg"],
    ["'59 Chevy Impala", "59ChevyImpala.jpg"],
    ["Morgan Super 3", "MorganSuper3.jpg"],
    ["Custom '72 Chevy LUV", "Custom72ChevyLUV.jpg"],
    ["La Troca", "LaTroca.jpg"],
    ["Standard Kart", "StandardKart.jpg"],
    ["Classic TV Series Batmobile", "ClassicTVSeriesBatmobile.jpg"],
    ["Quick Chat", "QuickChat.jpg"],
    ["Pagani Zonda Cinque", "PaganiZondaCinque.jpg"],
    ["BMW 635 CSi", "BMW635CSi.jpg"],
    ["'20 Toyota GR Supra", "20ToyotaGRSupra.jpg"],
    ["Honda Civic Custom", "HondaCivicCustom.jpg"],
    ["'16 Lamborghini Centenario Roadster", "16LamborghiniCentenarioRoadster.jpg"],
    ["Gordon Murray Automotive T.33", "GordonMurrayAutomotiveT33.jpg"],
    ["Ford Mustang Mach-E 1400", "FordMustangMachE1400.jpg"],
    ["Honda Odyssey", "HondaOdyssey.jpg"],
    ["'70 Dodge Hemi Challenger", "70DodgeHemiChallenger.jpg"],
    ["Rodger Dodger", "RodgerDodger.jpg"],
    ["Fiat Beast of Turin", "FiatBeastOfTurin.jpg"],
    ["Tooned Purple Passion", "ToonedPurplePassion.jpg"],
    ["Porsche 911 Carrera T", "Porsche911CarreraT.jpg"],
    ["Dino 206 GT", "Dino206GT.jpg"],
    ["Ford F-150 Lightning Supertruck", "FordF150LightningSupertruck.jpg"],
  ],

  H: [
    ["Lotus Sport Elise", "LotusSportElise.jpg", "super"],
    ["Total Disposal", "TotalDisposal.jpg", "thunt"],
    ["Cadillac Celestiq", "CadillacCelestiq.jpg"],
    ["Mercedes-Benz CLA HW", "MercedesBenzCLAHW.jpg"],
    ["Twin Tags", "TwinTags.jpg"],
    ["VW ID. Buzz Bomb", "VWIDBuzzBomb.jpg"],
    ["La Liebre", "LaLiebre.jpg"],
    ["Austin Mini Cooper S", "AustinMiniCooperS.jpg"],
    ["Ferrari SF90 Stradale", "FerrariSF90Stradale.jpg"],
    ["Kick Sauber F1 Team", "KickSauberF1Team.jpg"],
    ["1983 Porsche 928S", "1983Porsche928S.jpg"],
    ["'65 Mercury Comet Cyclone", "65MercuryCometCyclone.jpg"],
    ["'64 Lincoln Continental", "64LincolnContinental.jpg"],
    ["Tooned Volkswagen Golf Mk1", "ToonedVolkswagenGolfMk1.jpg"],
    ["'17 Audi RS 6 Avant", "17AudiRS6Avant.jpg"],
    ["'70 Ford Escort RS1600", "70FordEscortRS1600.jpg"],
    ["Datsun 620", "Datsun620.jpg"],
    ["Purple Passion", "PurplePassion.jpg"],
    ["'69 Chevelle", "69Chevelle.jpg"],
    ["Monster High Ghoul Mobile", "MonsterHighGhoulMobile.jpg"],
    ["High-Tail Chaser", "HighTailChaser.jpg"],
    ["El Segundo Rallye", "ElSegundoRallye.jpg"],
    ["Gone Mad", "GoneMad.jpg"],
    ["Super Twin Mill", "SuperTwinMill.jpg"],
    ["Raijin Express", "RaijinExpress.jpg"],
    ["Mailed It!", "MailedIt.jpg"],
    ["Mazda Autozam", "MazdaAutozam.jpg"],
    ["Wattzup", "Wattzup.jpg"],
    ["X-Steam", "XSteam.jpg"],
    ["Track Ripper", "TrackRipper.jpg"],
    ["Mach Speeder", "MachSpeeder.jpg"],
    ["Head Gasket", "HeadGasket.jpg"],
    ["Roller Toaster", "RollerToaster.jpg"],
    ["Dessert Drifter", "DessertDrifter.jpg"],
  ],

  J: [
    ["Subaru Impreza WRX", "SubaruImprezaWRX.jpg", "super"],
    ["Amaru GTC", "AmaruGTC.jpg", "thunt"],
    ["'88 Mitsubishi Starion", "88MitsubishiStarion.jpg"],
    ["PT Fast", "PTFast.jpg"],
    ["Chop 'N Bloc", "ChopNBloc.jpg"],
    ["Mad Drip", "MadDrip.jpg"],
    ["'82 Toyota Supra", "82ToyotaSupra.jpg"],
    ["'94 Audi Avant RS2", "94AudiAvantRS2.jpg"],
    ["Jaguar XJC V12 Coupé", "JaguarXJCV12Coupe.jpg"],
    ["'70 Dodge Charger", "70DodgeCharger.jpg"],
    ["'63 Chevy II", "63ChevyII.jpg"],
    ["'55 Chevy", "55Chevy.jpg"],
    ["'70 Buick GSX", "70BuickGSX.jpg"],
    ["'68 Shelby GT500", "68ShelbyGT500.jpg"],
    ["Porsche Taycan Turbo S", "PorscheTaycanTurboS.jpg"],
    ["'11 Corvette Grand Sport", "11CorvetteGrandSport.jpg"],
    ["Batmobile", "Batmobile.jpg"],
    ["Pass 'N Go", "PassNGo.jpg"],
    ["Duck N' Roll", "DuckNRoll.jpg"],
    ["5 Alarm", "5Alarm.jpg"],
    ["Haulerback", "Haulerback.jpg"],
    ["Mountain Mauler", "MountainMauler.jpg"],
  ],

  K: [
    ["'94 Toyota Supra", "94ToyotaSupra.jpg", "super"],
    ["Sweet Driver", "SweetDriver.jpg", "thunt"],
    ["BMW M4 GT3", "BMWM4GT3.jpg"],
    ["Lil' Mad", "LilMad.jpg"],
    ["Click Shift", "ClickShift.jpg"],
    ["Aston Martin Aramco Formula One Team", "AstonMartinAramcoFormulaOneTeam.jpg"],
    ["Nissan Skyline GT-R (BNR34)", "NissanSkylineGTRBNR34.jpg"],
    ["Ferrari 365 GTB4 Competizione", "Ferrari365GTB4Competizione.jpg"],
    ["Spider-Mobile", "SpiderMobile.jpg"],
    ["'18 Camaro SS", "18CamaroSS.jpg"],
    ["1970 Pontiac Firebird", "1970PontiacFirebird.jpg"],
    ["'83 Chevy Silverado", "83ChevySilverado.jpg"],
    ["Toyota AE86 Sprinter Trueno", "ToyotaAE86SprinterTrueno.jpg"],
    ["Maserati Shamal", "MaseratiShamal.jpg"],
    ["Renault Espace F1", "RenaultEspaceF1.jpg"],
    ["Lil' Roar", "LilRoar.jpg"],
    ["Fiat 500C", "Fiat500C.jpg"],
    ["Mazda MX-5 Miata", "MazdaMX5Miata.jpg"],
    ["Drift Box", "DriftBox.jpg"],
    ["El Segundo Coupé Clip", "ElSegundoCoupeClip.jpg"],
    ["Erikenstein Rod", "ErikensteinRod.jpg"],
    ["Decidedly Go", "DecidedlyGo.jpg"],
    ["Mod Mill", "ModMill.jpg"],
    ["Punk Rod", "PunkRod.jpg"],
    ["Street Shaker", "StreetShaker.jpg"],
    ["Pedal Driver", "PedalDriver.jpg"],
    ["Rapid Pulse", "RapidPulse.jpg"],
    ["Supercharged", "Supercharged.jpg"],
    ["Bully Goat", "BullyGoat.jpg"],
    ["Street Shrieker", "StreetShrieker.jpg"],
  ],

  L: [
    ["Nissan Maxima Drift Car", "NissanMaximaDriftCar.jpg", "super"],
    ["Mad Manga", "MadManga.jpg", "thunt"],
    ["1972 Datsun Sunny Coupé", "1972DatsunSunnyCoupe.jpg"],
    ["Uncertain-T", "UncertainT.jpg"],
    ["Project Twin Mill", "ProjectTwinMill.jpg"],
    ["HW Test Ride", "HWTestRide.jpg"],
    ["2024 Aston Martin Vantage GT3", "2024AstonMartinVantageGT3.jpg"],
    ["Deora Too'nd", "DeoraToond.jpg"],
    ["Custom '62 Chevy Pickup", "Custom62ChevyPickup.jpg"],
    ["'96 Dodge Viper GTS", "96DodgeViperGTS.jpg"],
    ["Bugatti Bolide", "BugattiBolide.jpg"],
    ["Lucid Air", "LucidAir.jpg"],
    ["'98 Honda Prelude", "98HondaPrelude.jpg"],
    ["'68 Corvette - Gas Monkey Garage", "68CorvetteGasMonkeyGarage.jpg"],
    ["Alfa Romeo Giulia TI Super", "AlfaRomeoGiuliaTISuper.jpg"],
    ["Lotus Cortina", "LotusCortina.jpg"],
    ["'33 Ford Lo Boy", "33FordLoBoy.jpg"],
    ["'21 Ford Bronco", "21FordBronco.jpg"],
    ["Volvo 240 Drift Wagon", "Volvo240DriftWagon.jpg"],
    ["The Dark Knight Batmobile", "TheDarkKnightBatmobile.jpg"],
    ["El Segundo Coupe", "ElSegundoCoupe.jpg"],
    ["Screamliner", "Screamliner.jpg"],
    ["Hyper Rocker", "HyperRocker.jpg"],
  ],
  M: [
    ["Porsche 911 Carrera RS 2.7", "Porsche911CarreraRS27.jpg", "super"],
    ["Ford Model A Custom '31", "FordModelACustom31.jpg", "thunt"],
    ["Ferrari F2004", "FerrariF2004.jpg"],
    ["1963 Ford Galaxie", "1963FordGalaxie.jpg"],
    ["2019 Audi TT Safari", "2019AudiTTSafari.jpg"],
    ["Salt Streaker", "SaltStreaker.jpg"],
    ["Ferrari 12Cilindri", "Ferrari12Cilindri.jpg"],
    ["Toyota Prius Custom", "ToyotaPriusCustom.jpg"],
    ["Maserati Tipo 61", "MaseratiTipo61.jpg"],
    ["X-Cceleron", "XCceleron.jpg"],
    ["Eggshelleracer", "Eggshelleracer.jpg"],
    ["1970 Custom Plymouth Road Runner", "1970CustomPlymouthRoadRunner.jpg"],
    ["'19 Mercedes-Benz A-Class", "19MercedesBenzAClass.jpg"],
    ["'96 Porsche Carrera", "96PorscheCarrera.jpg"],
    ["'71 Lamborghini Miura SV", "71LamborghiniMiuraSV.jpg"],
    ["Mazda RX-7", "MazdaRX7.jpg"],
    ["Datsun 240Z", "Datsun240Z.jpg"],
    ["'16 Cadillac ATS-V R", "16CadillacATSVR.jpg"],
    ["'66 Buick Riviera", "66BuickRiviera.jpg"],
    ["'68 Mercury Cougar", "68MercuryCougar.jpg"],
    ["El Segundo Rallye", "ElSegundoRallye.jpg"],
    ["Bone Shaker", "BoneShaker.jpg"],
    ["Kei Swap", "KeiSwap.jpg"],
    ["Cruise Bruiser", "CruiseBruiser.jpg"],
    ["Hoto Roto", "HotoRoto.jpg"],
    ["Slide-Burn", "SlideBurn.jpg"],
    ["Voltage Spike", "VoltageSpike.jpg"],
    ["Donut Drifter", "DonutDrifter.jpg"],
    ["Bullet Proof", "BulletProof.jpg"],
  ],
  N: [
    ["'23 RAM 1500", "23RAM1500.jpg", "super"],
    ["Fast Fish", "FastFish.jpg", "thunt"],
    ["Mini JCW Electric", "MiniJCWElectric.jpg"],
    ["Mickey Mouse Car", "MickeyMouseCar.jpg"],
    ["Armored Batmobile", "ArmoredBatmobile.jpg"],
    ["Go-Realla-Fast", "GoReallaFast.jpg"],
    ["McLaren W1", "McLarenW1.jpg"],
    ["McMurtry Spéirling", "McMurtrySpeirling.jpg"],
    ["Tooned Volkswagen Golf Mk1", "ToonedVolkswagenGolfMk1.jpg"],
    ["'65 Mercury Comet Cyclone", "65MercuryCometCyclone.jpg"],
    ["'76 Chevy Chevette", "76ChevyChevette.jpg"],
    ["Cupra e-Racer", "CupraeRacer.jpg"],
    ["'96 Chevrolet Impala SS", "96ChevroletImpalaSS.jpg"],
    ["'85 Honda City Turbo II", "85HondaCityTurboII.jpg"],
    ["Datsun 620", "Datsun620.jpg"],
    ["Morgan Super 3", "MorganSuper3.jpg"],
    ["Polestar", "Polestar.jpg"],
    ["Party Wagon", "PartyWagon.jpg"],
    ["24/Seven", "24Seven.jpg"],
    ["Circle Tracker", "CircleTracker.jpg"],
    ["Tooned Purple Passion", "ToonedPurplePassion.jpg"],
    ["Surf 'N Turf", "SurfNTurf.jpg"],
    ["Twin Dorado", "TwinDorado.jpg"],
  ],
  P: [
    ["'70 Plymouth AAR Cuda", "70PlymouthAARCuda.jpg", "super"],
    ["Nissan Skyline HT 2000GT-X", "NissanSkylineHT2000GTX.jpg", "thunt"],
    ["Aston Martin DB5 Safari Edition", "AstonMartinDB5SafariEdition.jpg"],
    ["Ridge Crest GT", "RidgeCrestGT.jpg"],
    ["Dino 206 GT", "Dino206GT.jpg"],
    ["Fiat Beast of Turin", "FiatBeastofTurin.jpg"],
    ["'88 Mitsubishi Starion", "88MitsubishiStarion.jpg"],
    ["Custom 2020 Honda e", "Custom2020Hondae.jpg"],
    ["2019 Audi R8 Spyder", "2019AudiR8Spyder.jpg"],
    ["'89 Mazda Savanna RX-7 FC3S", "89MazdaSavannaRX7FC3S.jpg"],
    ["Nissan Skyline 2000 GT-R", "NissanSkyline2000GTR.jpg"],
    ["'20 Dodge Charger Hellcat", "20DodgeChargerHellcat.jpg"],
    ["'70 Ford Escort RS1600", "70FordEscortRS1600.jpg"],
    ["'64 Dodge 330", "64Dodge330.jpg"],
    ["Custom '72 Chevy LUV", "Custom72ChevyLUV.jpg"],
    ["Vairstrike", "Vairstrike.jpg"],
    ["Twin Tags", "TwinTags.jpg"],
    ["Chop 'N Bloc", "ChopNBloc.jpg"],
    ["Long Bloc", "LongBloc.jpg"],
    ["Hako Type D", "HakoTypeD.jpg"],
    ["Gone Mad", "GoneMad.jpg"],
    ["Time Shifter", "TimeShifter.jpg"],
    ["Feline Lucky", "FelineLucky.jpg"],
    ["Duck N' Roll", "DuckNRoll.jpg"],
    ["Birthday Bomber", "BirthdayBomber.jpg"],
    ["Mid Mill", "MidMill.jpg"],
    ["Mach Speeder", "MachSpeeder.jpg"],
    ["Mailed It!", "MailedIt.jpg"],
  ],
  Q: [
    ["'67 Pontiac Firebird 400", "67PontiacFirebird400.jpg", "super"],
    ["Gazella GT", "GazellaGT.jpg", "thunt"],
    ["'94 Audi Avant RS2", "94AudiAvantRS2.jpg"],
    ["Custom Vanster", "CustomVanster.jpg"],
    ["Nissan Skyline GT-R (BNR34)", "NissanSkylineGTRBNR34.jpg"],
    ["Custom '66 Toronado", "Custom66Toronado.jpg"],
    ["Punk Rod", "PunkRod.jpg"],
    ["Porsche 911 Turbo Cabriolet", "Porsche911TurboCabriolet.jpg"],
    ["Mad Drip", "MadDrip.jpg"],
    ["Mod Mill", "ModMill.jpg"],
    ["Corvette C7 Z06", "CorvetteC7Z06.jpg"],
    ["Bully Goat", "BullyGoat.jpg"],
    ["1985 Honda CR-X", "1985HondaCRX.jpg"],
    ["Mazda RX-3", "MazdaRX3.jpg"],
    ["1966 Bat Boat", "1966BatBoat.jpg"],
    ["Jaguar XJC V12 Coupé", "JaguarXJCV12Coupe.jpg"],
    ["Mini JCW Electric", "MiniJCWElectric.jpg"],
    ["Click Shift", "ClickShift.jpg"],
    ["Porsche 908-3", "Porsche9083.jpg"],
    ["BMW M4 GT3", "BMWM4GT3.jpg"],
    ["Mercedes-Benz CLA HW", "MercedesBenzCLAHW.jpg"],
    ["Ford F-150 Lightning Supertruck", "FordF150LightningSupertruck.jpg"],
    ["'68 Dodge Dart", "68DodgeDart.jpg"],
    ["Cadillac Celestiq", "CadillacCelestiq.jpg"],
    ["Toyota AE86 Sprinter Trueno", "ToyotaAE86SprinterTrueno.jpg"],
  ],

};



function iniciarPaginaDoLote() { // FUNCAO QUE CONTROLA A PAGINA


  const caixaDosCarrinhos = document.getElementById('listaCarrinhos');
  const campoPesquisa = document.getElementById('campoPesquisa');


  if (!caixaDosCarrinhos || !campoPesquisa) { // se nao for pagina de nenhum um lote (ex: index.html) ai nao faz nada
    return;
  }

  const letraDoLote = caixaDosCarrinhos.dataset.lote; // pega a letra do lote
  const carrinhosDoLote = lotesCarrinhos[letraDoLote] || []; // pega o array


  function mostrarCarrinhos(carrinhos) {  // FUNCAO QUE MOSTRA OS CARD

    // Checa se nenhum carrinho foi encontrado, caso for:
    if (carrinhos.length === 0) {

      caixaDosCarrinhos.innerHTML = `
                <div class="col-12 text-center">
                    <h3>Nenhum carrinho encontrado :( </h3>
                </div>
            `;
      return;

    }

    let cards = ''; //junta o html os cards

    carrinhos.forEach((carrinho) => { // Passa por cada carrinho do array

      let classeBorda = ''; // Define a borda dependendo do tipo do carrinho (terceiro item do array)

      if (carrinho[2] === 'super') {
        classeBorda = ' cardSuperThunt'; // Super T-hunt - borda amarela
      } else if (carrinho[2] === 'thunt') {
        classeBorda = ' cardThunt'; // T-hunt - borda branca
      }

      // Cria o card de cada carrinho com imagem e nome
      cards += `
                <div class="col-6 col-md-4 col-lg-3">
                    <div class="loteCard${classeBorda}">
                        <div class="loteImagem">
                            <img src="../src/assets/GaleriaLote${letraDoLote}2026/${carrinho[1]}" alt="${carrinho[0]}">
                        </div>
                        <div class="loteInformacao">
                            <h3>${carrinho[0]}</h3>
                        </div>
                    </div>
                </div>
            `;
    });

    caixaDosCarrinhos.innerHTML = cards; // coloca os cards de uma vez na pagina
  }


  function simplificarTexto(texto) { // FUNCAO QUE TIRA OS ACENTOS E DEIXA TUDO NO MINUSCULO

    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  }

  // PARTE DO FILTRO DA PESQUISA
  campoPesquisa.addEventListener('input', function () { // Detecta quando digita no input

    const informacaoPesquisada = simplificarTexto(campoPesquisa.value.trim()); // remove os espacos do comeco e do final e chama a funcao de simplifica

    const carrinhosFiltrados = carrinhosDoLote.filter((carrinho) => { // Filtra os carrinhos
      return simplificarTexto(carrinho[0]).includes(informacaoPesquisada); // verifica se o nome do carrinho tem o que foi digitado
    });

    mostrarCarrinhos(carrinhosFiltrados); // mostra os carrinhos dps da busca
  });


  mostrarCarrinhos(carrinhosDoLote); // mostra todos os carrinhos carrega a pag
}

iniciarPaginaDoLote(); // executa a funcao
