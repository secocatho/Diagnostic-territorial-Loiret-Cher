var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_CartoVoyagerLabels_1 = new ol.layer.Tile({
            'title': 'Carto Voyager Labels',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://cartodb-basemaps-a.global.ssl.fastly.net/rastertiles/voyager/{z}/{x}/{y}.png'
            })
        });
var format_VillesCher_2 = new ol.format.GeoJSON();
var features_VillesCher_2 = format_VillesCher_2.readFeatures(json_VillesCher_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VillesCher_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VillesCher_2.addFeatures(features_VillesCher_2);
var lyr_VillesCher_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VillesCher_2, 
                style: style_VillesCher_2,
                popuplayertitle: 'Villes Cher',
                interactive: false,
                title: '<img src="styles/legend/VillesCher_2.png" /> Villes Cher'
            });
var format_RisquedePrcariteAlimentaire_3 = new ol.format.GeoJSON();
var features_RisquedePrcariteAlimentaire_3 = format_RisquedePrcariteAlimentaire_3.readFeatures(json_RisquedePrcariteAlimentaire_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RisquedePrcariteAlimentaire_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RisquedePrcariteAlimentaire_3.addFeatures(features_RisquedePrcariteAlimentaire_3);
var lyr_RisquedePrcariteAlimentaire_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RisquedePrcariteAlimentaire_3, 
                style: style_RisquedePrcariteAlimentaire_3,
                popuplayertitle: 'Risque de Précarite Alimentaire',
                interactive: true,
    title: 'Risque de Précarite Alimentaire<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_3_0.png" /> Le plus bas<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_3_1.png" /> Bas<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_3_2.png" /> Moyen<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_3_3.png" /> Élevé<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_3_4.png" /> Le plus élevé<br />' });
var format_Couveragedelaidealimentaire_4 = new ol.format.GeoJSON();
var features_Couveragedelaidealimentaire_4 = format_Couveragedelaidealimentaire_4.readFeatures(json_Couveragedelaidealimentaire_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Couveragedelaidealimentaire_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Couveragedelaidealimentaire_4.addFeatures(features_Couveragedelaidealimentaire_4);
var lyr_Couveragedelaidealimentaire_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Couveragedelaidealimentaire_4, 
                style: style_Couveragedelaidealimentaire_4,
                popuplayertitle: 'Couverage (%) de l\'aide alimentaire',
                interactive: true,
    title: 'Couverage (%) de l\'aide alimentaire<br />\
    <img src="styles/legend/Couveragedelaidealimentaire_4_0.png" /> 2.5 - 4.7<br />\
    <img src="styles/legend/Couveragedelaidealimentaire_4_1.png" /> 4.7 - 11<br />\
    <img src="styles/legend/Couveragedelaidealimentaire_4_2.png" /> 11 - 16.3<br />\
    <img src="styles/legend/Couveragedelaidealimentaire_4_3.png" /> 16.3 - 28.7<br />\
    <img src="styles/legend/Couveragedelaidealimentaire_4_4.png" /> 28.7 - 38.4<br />' });
var format_Erreurdesortie_5 = new ol.format.GeoJSON();
var features_Erreurdesortie_5 = format_Erreurdesortie_5.readFeatures(json_Erreurdesortie_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Erreurdesortie_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Erreurdesortie_5.addFeatures(features_Erreurdesortie_5);
var lyr_Erreurdesortie_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Erreurdesortie_5, 
                style: style_Erreurdesortie_5,
                popuplayertitle: 'Erreur de sortie',
                interactive: true,
                title: '<img src="styles/legend/Erreurdesortie_5.png" /> Erreur de sortie'
            });
var format_VillesLoiret_6 = new ol.format.GeoJSON();
var features_VillesLoiret_6 = format_VillesLoiret_6.readFeatures(json_VillesLoiret_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VillesLoiret_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VillesLoiret_6.addFeatures(features_VillesLoiret_6);
var lyr_VillesLoiret_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VillesLoiret_6, 
                style: style_VillesLoiret_6,
                popuplayertitle: 'Villes Loiret',
                interactive: false,
                title: '<img src="styles/legend/VillesLoiret_6.png" /> Villes Loiret'
            });
var format_Restaurantsocial_7 = new ol.format.GeoJSON();
var features_Restaurantsocial_7 = format_Restaurantsocial_7.readFeatures(json_Restaurantsocial_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Restaurantsocial_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Restaurantsocial_7.addFeatures(features_Restaurantsocial_7);
var lyr_Restaurantsocial_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Restaurantsocial_7, 
                style: style_Restaurantsocial_7,
                popuplayertitle: 'Restaurant social',
                interactive: true,
                title: '<img src="styles/legend/Restaurantsocial_7.png" /> Restaurant social'
            });
var format_Restaurantsocialetsolidaire_8 = new ol.format.GeoJSON();
var features_Restaurantsocialetsolidaire_8 = format_Restaurantsocialetsolidaire_8.readFeatures(json_Restaurantsocialetsolidaire_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Restaurantsocialetsolidaire_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Restaurantsocialetsolidaire_8.addFeatures(features_Restaurantsocialetsolidaire_8);
var lyr_Restaurantsocialetsolidaire_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Restaurantsocialetsolidaire_8, 
                style: style_Restaurantsocialetsolidaire_8,
                popuplayertitle: 'Restaurant social et solidaire',
                interactive: true,
                title: '<img src="styles/legend/Restaurantsocialetsolidaire_8.png" /> Restaurant social et solidaire'
            });
var format_Jardinsolidaire_9 = new ol.format.GeoJSON();
var features_Jardinsolidaire_9 = format_Jardinsolidaire_9.readFeatures(json_Jardinsolidaire_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jardinsolidaire_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jardinsolidaire_9.addFeatures(features_Jardinsolidaire_9);
var lyr_Jardinsolidaire_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jardinsolidaire_9, 
                style: style_Jardinsolidaire_9,
                popuplayertitle: 'Jardin solidaire',
                interactive: true,
                title: '<img src="styles/legend/Jardinsolidaire_9.png" /> Jardin solidaire'
            });
var format_Espacefamille_10 = new ol.format.GeoJSON();
var features_Espacefamille_10 = format_Espacefamille_10.readFeatures(json_Espacefamille_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Espacefamille_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Espacefamille_10.addFeatures(features_Espacefamille_10);
var lyr_Espacefamille_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Espacefamille_10, 
                style: style_Espacefamille_10,
                popuplayertitle: 'Espace famille',
                interactive: true,
                title: '<img src="styles/legend/Espacefamille_10.png" /> Espace famille'
            });
var format_piceriesocialeetsolidaire_11 = new ol.format.GeoJSON();
var features_piceriesocialeetsolidaire_11 = format_piceriesocialeetsolidaire_11.readFeatures(json_piceriesocialeetsolidaire_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piceriesocialeetsolidaire_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piceriesocialeetsolidaire_11.addFeatures(features_piceriesocialeetsolidaire_11);
var lyr_piceriesocialeetsolidaire_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piceriesocialeetsolidaire_11, 
                style: style_piceriesocialeetsolidaire_11,
                popuplayertitle: 'Épicerie sociale et solidaire',
                interactive: true,
                title: '<img src="styles/legend/piceriesocialeetsolidaire_11.png" /> Épicerie sociale et solidaire'
            });
var format_piceriesolidaire_12 = new ol.format.GeoJSON();
var features_piceriesolidaire_12 = format_piceriesolidaire_12.readFeatures(json_piceriesolidaire_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piceriesolidaire_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piceriesolidaire_12.addFeatures(features_piceriesolidaire_12);
var lyr_piceriesolidaire_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piceriesolidaire_12, 
                style: style_piceriesolidaire_12,
                popuplayertitle: 'Épicerie solidaire',
                interactive: true,
                title: '<img src="styles/legend/piceriesolidaire_12.png" /> Épicerie solidaire'
            });
var format_piceriesociale_13 = new ol.format.GeoJSON();
var features_piceriesociale_13 = format_piceriesociale_13.readFeatures(json_piceriesociale_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piceriesociale_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piceriesociale_13.addFeatures(features_piceriesociale_13);
var lyr_piceriesociale_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piceriesociale_13, 
                style: style_piceriesociale_13,
                popuplayertitle: 'Épicerie sociale',
                interactive: true,
                title: '<img src="styles/legend/piceriesociale_13.png" /> Épicerie sociale'
            });
var format_Petitdjeuner_14 = new ol.format.GeoJSON();
var features_Petitdjeuner_14 = format_Petitdjeuner_14.readFeatures(json_Petitdjeuner_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Petitdjeuner_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Petitdjeuner_14.addFeatures(features_Petitdjeuner_14);
var lyr_Petitdjeuner_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Petitdjeuner_14, 
                style: style_Petitdjeuner_14,
                popuplayertitle: 'Petit déjeuner',
                interactive: true,
                title: '<img src="styles/legend/Petitdjeuner_14.png" /> Petit déjeuner'
            });
var format_Distributionrepas_15 = new ol.format.GeoJSON();
var features_Distributionrepas_15 = format_Distributionrepas_15.readFeatures(json_Distributionrepas_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distributionrepas_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distributionrepas_15.addFeatures(features_Distributionrepas_15);
var lyr_Distributionrepas_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distributionrepas_15, 
                style: style_Distributionrepas_15,
                popuplayertitle: 'Distribution repas',
                interactive: true,
                title: '<img src="styles/legend/Distributionrepas_15.png" /> Distribution repas'
            });
var format_Cuisinepartage_16 = new ol.format.GeoJSON();
var features_Cuisinepartage_16 = format_Cuisinepartage_16.readFeatures(json_Cuisinepartage_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cuisinepartage_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cuisinepartage_16.addFeatures(features_Cuisinepartage_16);
var lyr_Cuisinepartage_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cuisinepartage_16, 
                style: style_Cuisinepartage_16,
                popuplayertitle: 'Cuisine partagée',
                interactive: true,
                title: '<img src="styles/legend/Cuisinepartage_16.png" /> Cuisine partagée'
            });
var format_Colisbb_17 = new ol.format.GeoJSON();
var features_Colisbb_17 = format_Colisbb_17.readFeatures(json_Colisbb_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Colisbb_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Colisbb_17.addFeatures(features_Colisbb_17);
var lyr_Colisbb_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Colisbb_17, 
                style: style_Colisbb_17,
                popuplayertitle: 'Colis bébé',
                interactive: true,
                title: '<img src="styles/legend/Colisbb_17.png" /> Colis bébé'
            });
var format_Centreitinrant_18 = new ol.format.GeoJSON();
var features_Centreitinrant_18 = format_Centreitinrant_18.readFeatures(json_Centreitinrant_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centreitinrant_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centreitinrant_18.addFeatures(features_Centreitinrant_18);
var lyr_Centreitinrant_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centreitinrant_18, 
                style: style_Centreitinrant_18,
                popuplayertitle: 'Centre itinérant',
                interactive: true,
                title: '<img src="styles/legend/Centreitinrant_18.png" /> Centre itinérant'
            });
var format_Ateliercuisine_19 = new ol.format.GeoJSON();
var features_Ateliercuisine_19 = format_Ateliercuisine_19.readFeatures(json_Ateliercuisine_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ateliercuisine_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ateliercuisine_19.addFeatures(features_Ateliercuisine_19);
var lyr_Ateliercuisine_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ateliercuisine_19, 
                style: style_Ateliercuisine_19,
                popuplayertitle: 'Atelier cuisine',
                interactive: true,
                title: '<img src="styles/legend/Ateliercuisine_19.png" /> Atelier cuisine'
            });
var format_Accueildejour_20 = new ol.format.GeoJSON();
var features_Accueildejour_20 = format_Accueildejour_20.readFeatures(json_Accueildejour_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Accueildejour_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Accueildejour_20.addFeatures(features_Accueildejour_20);
var lyr_Accueildejour_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Accueildejour_20, 
                style: style_Accueildejour_20,
                popuplayertitle: 'Accueil de jour',
                interactive: true,
                title: '<img src="styles/legend/Accueildejour_20.png" /> Accueil de jour'
            });
var format_Panieralimentaire_21 = new ol.format.GeoJSON();
var features_Panieralimentaire_21 = format_Panieralimentaire_21.readFeatures(json_Panieralimentaire_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Panieralimentaire_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Panieralimentaire_21.addFeatures(features_Panieralimentaire_21);
var lyr_Panieralimentaire_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Panieralimentaire_21, 
                style: style_Panieralimentaire_21,
                popuplayertitle: 'Panier alimentaire',
                interactive: true,
                title: '<img src="styles/legend/Panieralimentaire_21.png" /> Panier alimentaire'
            });
var format_Camionitinrant_22 = new ol.format.GeoJSON();
var features_Camionitinrant_22 = format_Camionitinrant_22.readFeatures(json_Camionitinrant_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Camionitinrant_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Camionitinrant_22.addFeatures(features_Camionitinrant_22);
var lyr_Camionitinrant_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Camionitinrant_22, 
                style: style_Camionitinrant_22,
                popuplayertitle: 'Camion itinérant',
                interactive: true,
                title: '<img src="styles/legend/Camionitinrant_22.png" /> Camion itinérant'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_CartoVoyagerLabels_1.setVisible(true);lyr_VillesCher_2.setVisible(true);lyr_RisquedePrcariteAlimentaire_3.setVisible(true);lyr_Couveragedelaidealimentaire_4.setVisible(true);lyr_Erreurdesortie_5.setVisible(true);lyr_VillesLoiret_6.setVisible(true);lyr_Restaurantsocial_7.setVisible(true);lyr_Restaurantsocialetsolidaire_8.setVisible(true);lyr_Jardinsolidaire_9.setVisible(true);lyr_Espacefamille_10.setVisible(true);lyr_piceriesocialeetsolidaire_11.setVisible(true);lyr_piceriesolidaire_12.setVisible(true);lyr_piceriesociale_13.setVisible(true);lyr_Petitdjeuner_14.setVisible(true);lyr_Distributionrepas_15.setVisible(true);lyr_Cuisinepartage_16.setVisible(true);lyr_Colisbb_17.setVisible(true);lyr_Centreitinrant_18.setVisible(true);lyr_Ateliercuisine_19.setVisible(true);lyr_Accueildejour_20.setVisible(true);lyr_Panieralimentaire_21.setVisible(true);lyr_Camionitinrant_22.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_CartoVoyagerLabels_1,lyr_VillesCher_2,lyr_RisquedePrcariteAlimentaire_3,lyr_Couveragedelaidealimentaire_4,lyr_Erreurdesortie_5,lyr_VillesLoiret_6,lyr_Restaurantsocial_7,lyr_Restaurantsocialetsolidaire_8,lyr_Jardinsolidaire_9,lyr_Espacefamille_10,lyr_piceriesocialeetsolidaire_11,lyr_piceriesolidaire_12,lyr_piceriesociale_13,lyr_Petitdjeuner_14,lyr_Distributionrepas_15,lyr_Cuisinepartage_16,lyr_Colisbb_17,lyr_Centreitinrant_18,lyr_Ateliercuisine_19,lyr_Accueildejour_20,lyr_Panieralimentaire_21,lyr_Camionitinrant_22];
lyr_VillesCher_2.set('fieldAliases', {'Ville': 'Ville', 'X': 'X', 'Y': 'Y', });
lyr_RisquedePrcariteAlimentaire_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'CODE_SIREN': 'CODE_SIREN', 'NOM': 'NOM', 'NATURE': 'NATURE', 'Population': 'Population', 'score_fina': 'score_fina', 'Territoire': 'Territoire', 'layer': 'layer', 'path': 'path', 'Estimation du public en risque': 'Estimation du public en risque', 'Public accueili': 'Public accueili', 'Dispositifs': 'Dispositifs', });
lyr_Couveragedelaidealimentaire_4.set('fieldAliases', {'ID': 'ID', 'CODE_SIREN': 'CODE_SIREN', 'NOM': 'NOM', 'POPULATION': 'POPULATION', 'PETR': 'PETR', 'Territoire': 'Territoire', 'Nombre_PA': 'Nombre_PA', 'Repas_serv': 'Repas_serv', 'Couverage': 'Couverage', });
lyr_Erreurdesortie_5.set('fieldAliases', {'message': 'message', });
lyr_VillesLoiret_6.set('fieldAliases', {'Ville': 'Ville', 'X': 'X', 'Y': 'Y', });
lyr_Restaurantsocial_7.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Restaurantsocialetsolidaire_8.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Jardinsolidaire_9.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Espacefamille_10.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_piceriesocialeetsolidaire_11.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_piceriesolidaire_12.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_piceriesociale_13.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Petitdjeuner_14.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Distributionrepas_15.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Cuisinepartage_16.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Colisbb_17.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Centreitinrant_18.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Ateliercuisine_19.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Accueildejour_20.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Panieralimentaire_21.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Camionitinrant_22.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_VillesCher_2.set('fieldImages', {'Ville': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_RisquedePrcariteAlimentaire_3.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'CODE_SIREN': 'TextEdit', 'NOM': 'TextEdit', 'NATURE': 'TextEdit', 'Population': 'Range', 'score_fina': 'TextEdit', 'Territoire': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'Estimation du public en risque': 'TextEdit', 'Public accueili': 'TextEdit', 'Dispositifs': 'TextEdit', });
lyr_Couveragedelaidealimentaire_4.set('fieldImages', {'ID': 'TextEdit', 'CODE_SIREN': 'TextEdit', 'NOM': 'TextEdit', 'POPULATION': 'Range', 'PETR': 'TextEdit', 'Territoire': 'TextEdit', 'Nombre_PA': 'Range', 'Repas_serv': 'Range', 'Couverage': 'TextEdit', });
lyr_Erreurdesortie_5.set('fieldImages', {'message': '', });
lyr_VillesLoiret_6.set('fieldImages', {'Ville': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Restaurantsocial_7.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Restaurantsocialetsolidaire_8.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Jardinsolidaire_9.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Espacefamille_10.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_piceriesocialeetsolidaire_11.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_piceriesolidaire_12.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_piceriesociale_13.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Petitdjeuner_14.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Distributionrepas_15.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Cuisinepartage_16.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Colisbb_17.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Centreitinrant_18.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Ateliercuisine_19.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Accueildejour_20.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Panieralimentaire_21.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Camionitinrant_22.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_VillesCher_2.set('fieldLabels', {'Ville': 'inline label - visible with data', 'X': 'inline label - visible with data', 'Y': 'inline label - visible with data', });
lyr_RisquedePrcariteAlimentaire_3.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'CODE_SIREN': 'hidden field', 'NOM': 'inline label - always visible', 'NATURE': 'hidden field', 'Population': 'inline label - visible with data', 'score_fina': 'hidden field', 'Territoire': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'Estimation du public en risque': 'inline label - visible with data', 'Public accueili': 'inline label - visible with data', 'Dispositifs': 'header label - visible with data', });
lyr_Couveragedelaidealimentaire_4.set('fieldLabels', {'ID': 'hidden field', 'CODE_SIREN': 'hidden field', 'NOM': 'hidden field', 'POPULATION': 'hidden field', 'PETR': 'hidden field', 'Territoire': 'hidden field', 'Nombre_PA': 'inline label - visible with data', 'Repas_serv': 'inline label - visible with data', 'Couverage': 'hidden field', });
lyr_Erreurdesortie_5.set('fieldLabels', {'message': 'no label', });
lyr_VillesLoiret_6.set('fieldLabels', {'Ville': 'inline label - visible with data', 'X': 'inline label - visible with data', 'Y': 'inline label - visible with data', });
lyr_Restaurantsocial_7.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Restaurantsocialetsolidaire_8.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Jardinsolidaire_9.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Espacefamille_10.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_piceriesocialeetsolidaire_11.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'inline label - visible with data', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_piceriesolidaire_12.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_piceriesociale_13.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Petitdjeuner_14.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Distributionrepas_15.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Cuisinepartage_16.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Colisbb_17.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Centreitinrant_18.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Ateliercuisine_19.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Accueildejour_20.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Panieralimentaire_21.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Camionitinrant_22.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Camionitinrant_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});