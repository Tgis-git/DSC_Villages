var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Villages_3 = new ol.format.GeoJSON();
var features_Villages_3 = format_Villages_3.readFeatures(json_Villages_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Villages_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Villages_3.addFeatures(features_Villages_3);
var lyr_Villages_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Villages_3, 
                style: style_Villages_3,
                popuplayertitle: 'Villages',
                interactive: true,
    title: 'Villages<br />\
    <img src="styles/legend/Villages_3_0.png" /> SINDKHEDE (MH)<br />\
    <img src="styles/legend/Villages_3_1.png" /> SAKRI (MH)<br />\
    <img src="styles/legend/Villages_3_2.png" /> NANDURBAR (MH)<br />\
    <img src="styles/legend/Villages_3_3.png" /> MEGHRAJ (GUJ)<br />\
    <img src="styles/legend/Villages_3_4.png" /> BADOD (MP)<br />\
    <img src="styles/legend/Villages_3_5.png" /> AKRANI (MH)<br />\
    <img src="styles/legend/Villages_3_6.png" /> AKKALKUWA (MH)<br />' });
var format_Talukas_4 = new ol.format.GeoJSON();
var features_Talukas_4 = format_Talukas_4.readFeatures(json_Talukas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Talukas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Talukas_4.addFeatures(features_Talukas_4);
var lyr_Talukas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Talukas_4, 
                style: style_Talukas_4,
                popuplayertitle: 'Talukas',
                interactive: true,
                title: '<img src="styles/legend/Talukas_4.png" /> Talukas'
            });
var format_Districts_5 = new ol.format.GeoJSON();
var features_Districts_5 = format_Districts_5.readFeatures(json_Districts_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Districts_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Districts_5.addFeatures(features_Districts_5);
var lyr_Districts_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Districts_5, 
                style: style_Districts_5,
                popuplayertitle: 'Districts',
                interactive: true,
                title: '<img src="styles/legend/Districts_5.png" /> Districts'
            });
var format_States_6 = new ol.format.GeoJSON();
var features_States_6 = format_States_6.readFeatures(json_States_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_States_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_States_6.addFeatures(features_States_6);
var lyr_States_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_States_6, 
                style: style_States_6,
                popuplayertitle: 'States',
                interactive: true,
                title: '<img src="styles/legend/States_6.png" /> States'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_Villages_3.setVisible(true);lyr_Talukas_4.setVisible(false);lyr_Districts_5.setVisible(false);lyr_States_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleHybrid_1,lyr_GoogleSatellite_2,lyr_Villages_3,lyr_Talukas_4,lyr_Districts_5,lyr_States_6];
lyr_Villages_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'STATE_UT': 'STATE_UT', 'State_LGD': 'State_LGD', 'District': 'District', 'Dist_LGD': 'Dist_LGD', 'Sub_dist': 'Sub_dist', 'Subdis_LGD': 'Subdis_LGD', 'Subdis_Typ': 'Subdis_Typ', 'Vill_name': 'Vill_name', 'Vill_Cat': 'Vill_Cat', 'Vill_LGD': 'Vill_LGD', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'OBJECTID_1': 'OBJECTID_1', 'MOD_OR_NOT': 'MOD_OR_NOT', 'ORGI_Uniqu': 'ORGI_Uniqu', 'Villl_name': 'Villl_name', 'layer': 'layer', 'path': 'path', });
lyr_Talukas_4.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'STATE_UT': 'STATE_UT', 'STATE_LGD': 'STATE_LGD', 'DISTRICT': 'DISTRICT', 'DIST_LGD': 'DIST_LGD', 'SUB_DIST': 'SUB_DIST', 'SUBDIS_LGD': 'SUBDIS_LGD', 'SUBDIS_TYP': 'SUBDIS_TYP', 'REMARKS': 'REMARKS', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'layer': 'layer', 'path': 'path', });
lyr_Districts_5.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'STATE_UT': 'STATE_UT', 'STATE_LGD': 'STATE_LGD', 'DISTRICT': 'DISTRICT', 'DIST_LGD': 'DIST_LGD', 'REMARKS': 'REMARKS', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'layer': 'layer', 'path': 'path', });
lyr_States_6.set('fieldAliases', {'school_gis': 'school_gis', 'S_NAME': 'S_NAME', 'S_CODE': 'S_CODE', 'layer': 'layer', 'path': 'path', 'States': 'States', 'sT2': 'sT2', });
lyr_Villages_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'STATE_UT': 'TextEdit', 'State_LGD': 'TextEdit', 'District': 'TextEdit', 'Dist_LGD': 'TextEdit', 'Sub_dist': 'TextEdit', 'Subdis_LGD': 'TextEdit', 'Subdis_Typ': 'TextEdit', 'Vill_name': 'TextEdit', 'Vill_Cat': 'TextEdit', 'Vill_LGD': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'MOD_OR_NOT': 'TextEdit', 'ORGI_Uniqu': 'TextEdit', 'Villl_name': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Talukas_4.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'STATE_UT': 'TextEdit', 'STATE_LGD': 'TextEdit', 'DISTRICT': 'TextEdit', 'DIST_LGD': 'TextEdit', 'SUB_DIST': 'TextEdit', 'SUBDIS_LGD': 'TextEdit', 'SUBDIS_TYP': 'TextEdit', 'REMARKS': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Districts_5.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'STATE_UT': 'TextEdit', 'STATE_LGD': 'TextEdit', 'DISTRICT': 'TextEdit', 'DIST_LGD': 'TextEdit', 'REMARKS': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_States_6.set('fieldImages', {'school_gis': 'TextEdit', 'S_NAME': 'TextEdit', 'S_CODE': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'States': 'TextEdit', 'sT2': 'TextEdit', });
lyr_Villages_3.set('fieldLabels', {'OBJECTID': 'hidden field', 'STATE_UT': 'inline label - always visible', 'State_LGD': 'hidden field', 'District': 'inline label - always visible', 'Dist_LGD': 'hidden field', 'Sub_dist': 'inline label - always visible', 'Subdis_LGD': 'hidden field', 'Subdis_Typ': 'hidden field', 'Vill_name': 'inline label - always visible', 'Vill_Cat': 'hidden field', 'Vill_LGD': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'OBJECTID_1': 'hidden field', 'MOD_OR_NOT': 'hidden field', 'ORGI_Uniqu': 'hidden field', 'Villl_name': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_Talukas_4.set('fieldLabels', {'OBJECTID_1': 'hidden field', 'STATE_UT': 'inline label - always visible', 'STATE_LGD': 'hidden field', 'DISTRICT': 'inline label - always visible', 'DIST_LGD': 'hidden field', 'SUB_DIST': 'inline label - always visible', 'SUBDIS_LGD': 'hidden field', 'SUBDIS_TYP': 'hidden field', 'REMARKS': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_Districts_5.set('fieldLabels', {'OBJECTID_1': 'hidden field', 'STATE_UT': 'inline label - always visible', 'STATE_LGD': 'hidden field', 'DISTRICT': 'inline label - always visible', 'DIST_LGD': 'hidden field', 'REMARKS': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_States_6.set('fieldLabels', {'school_gis': 'hidden field', 'S_NAME': 'hidden field', 'S_CODE': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'States': 'inline label - always visible', 'sT2': 'hidden field', });
lyr_States_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});