var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_info_1 = new ol.format.GeoJSON();
var features_info_1 = format_info_1.readFeatures(json_info_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_info_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_info_1.addFeatures(features_info_1);
var lyr_info_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_info_1, 
                style: style_info_1,
                popuplayertitle: 'info',
                interactive: true,
                title: '<img src="styles/legend/info_1.png" /> info'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_info_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_info_1];
lyr_info_1.set('fieldAliases', {'fid': 'fid', 'Nom': 'Nom', 'Description': 'Description', 'Date': 'Date', });
lyr_info_1.set('fieldImages', {'fid': '', 'Nom': '', 'Description': '', 'Date': '', });
lyr_info_1.set('fieldLabels', {'fid': 'hidden field', 'Nom': 'header label - visible with data', 'Description': 'inline label - visible with data', 'Date': 'inline label - visible with data', });
lyr_info_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});