ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32718").setExtent([659776.054962, 5918882.832734, 691524.238449, 5935194.609590]);
var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_CASA_UTM8418S_1 = new ol.format.GeoJSON();
var features_CASA_UTM8418S_1 = format_CASA_UTM8418S_1.readFeatures(json_CASA_UTM8418S_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_CASA_UTM8418S_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CASA_UTM8418S_1.addFeatures(features_CASA_UTM8418S_1);
var lyr_CASA_UTM8418S_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CASA_UTM8418S_1, 
                style: style_CASA_UTM8418S_1,
                popuplayertitle: 'CASA_UTM8418S',
                interactive: true,
                title: '<img src="styles/legend/CASA_UTM8418S_1.png" /> CASA_UTM8418S'
            });

lyr_ESRITopo_0.setVisible(true);lyr_CASA_UTM8418S_1.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_CASA_UTM8418S_1];
lyr_CASA_UTM8418S_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'T_PREG': 'T_PREG', 'P_Correct': 'P_Correct', 'P_Error': 'P_Error', 'P_erradas': 'P_erradas', 'Porc_Tot': 'Porc_Tot', 'Porc_Err': 'Porc_Err', 'Porc_Corre': 'Porc_Corre', 'Reg_Estud': 'Reg_Estud', 'Comuna': 'Comuna', 'VIDEO': 'VIDEO', 'VIDEO_LINK': 'VIDEO_LINK', });
lyr_CASA_UTM8418S_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'T_PREG': 'TextEdit', 'P_Correct': 'TextEdit', 'P_Error': 'TextEdit', 'P_erradas': 'TextEdit', 'Porc_Tot': 'TextEdit', 'Porc_Err': 'TextEdit', 'Porc_Corre': 'TextEdit', 'Reg_Estud': 'TextEdit', 'Comuna': 'TextEdit', 'VIDEO': 'TextEdit', 'VIDEO_LINK': 'TextEdit', });
lyr_CASA_UTM8418S_1.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - always visible', 'T_PREG': 'inline label - always visible', 'P_Correct': 'inline label - always visible', 'P_Error': 'inline label - always visible', 'P_erradas': 'inline label - always visible', 'Porc_Tot': 'inline label - always visible', 'Porc_Err': 'inline label - always visible', 'Porc_Corre': 'inline label - always visible', 'Reg_Estud': 'inline label - always visible', 'Comuna': 'header label - always visible', 'VIDEO': 'inline label - always visible', 'VIDEO_LINK': 'no label', });
lyr_CASA_UTM8418S_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});