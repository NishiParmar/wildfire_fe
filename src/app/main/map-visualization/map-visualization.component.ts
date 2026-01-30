import { Component, OnInit, Inject, PLATFORM_ID, inject, AfterViewInit  } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
// import * as L from 'leaflet';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select'; 
import 'leaflet-geosearch/dist/geosearch.css';
import 'leaflet-draw';
declare const L: any; 
import { CommonProvider } from '../../common/common';
import { environment } from '../../../environments/environment';
import { Apiurl } from '../../common/route';
import { API_STATUS } from '../../configuration/api-status';
import { MatSnackBar } from '@angular/material/snack-bar';
import moment from 'moment'
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import 'leaflet.locatecontrol';
import { duration } from '../../configuration/common-config';
const baselayers = {
  "openstreetmap": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
  "googleStreets": L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
  }),
  "googleHybrid": L.tileLayer('http://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
  }),
  "googleSat": L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
  }),
  "googleTerrain": L.tileLayer('http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
  }),
 
  // "VMap": L.tileLayer('https://maps.vnpost.vn/api/tm/{z}/{x}/{y}@2x.png?apikey=8fb3246c12d442525034be04bcd038f22e34571be4adbd4c'),

};
// L.Marker.prototype.options.icon = markerIcon;
@Component({
  selector: 'app-map-visualization',
  standalone: true,
  imports: [
    CommonModule,
    MatSelectModule,
    MatIconModule,
    MatTooltipModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    FormsModule,
    MatNativeDateModule,
    MatInputModule,
    MatFormFieldModule],
  templateUrl: './map-visualization.component.html',
  styleUrl: './map-visualization.component.scss'
})
export class MapVisualizationComponent implements OnInit{
  date:any=new Date();
  map: any;
  lat: number = 16.382889;
  lon: number = 107.402344;
  drawnItems: any;
  mapData:any=[];
  areaList:any=[];
  dateList:any=[];
  datachild: any;
  mapForm:FormGroup;
  min:number=1;
  markersLayer :any;
  max:number=5;
  isFiletrClicked=false;
  defaultZoom=6;
  defaultLocation:any;
  constructor(
    private router : Router, 
    private commonProvider: CommonProvider ,
    private fb : FormBuilder) {
  
    this.formInit();
    this.markersLayer = L.LayerGroup
  }
  private _snackBar = inject(MatSnackBar);
  ngOnInit(): void {
    this.getAreaCoordinates();
    this.getAreaList();
    this.getDateList();
  }

  // function for init the form
   formInit(){
    this.mapForm = this.fb.group({
      area: [''],
      date: [''],
    });
   }

   // function for getting area list for dropdown
   getAreaList(){
      this.commonProvider.GetMethod(environment.API_URL + Apiurl.getAreaList )
      .then((response: any) => {
          if(response.status == API_STATUS.success){
            this.areaList = response.data;
          }
      })
      .catch(err => { 
        this._snackBar.open("There is issue while fetching Areas!",'', {duration:duration.snackbar_duration })
      })
   }

   // function for getting date list for dropdown
   getDateList(){
    this.commonProvider.GetMethod(environment.API_URL + Apiurl.getDateList )
    .then((response: any) => {
        if(response.status == API_STATUS.success){
          this.dateList = response.data;
        }
    })
    .catch(err => { 
      this._snackBar.open("There is issue while fetching Dates!",'', {duration:duration.snackbar_duration })
    })
   }

   // function for getting area coordinates for map
   getAreaCoordinates(){
    let dateArr :any=[];
    if(this.mapForm?.value?.date != null && this.mapForm?.value?.date.length > 0 ){
      this.mapForm.value.date?.forEach((element:any) => {
        dateArr.push(moment(new Date(element)).format("YYYY-MM-DD"))
      });
    }
    
    
    let obj={
        "AreaNames": this.mapForm.value.area ? this.mapForm.value.area : [],
        "Dates": dateArr? dateArr : []
    }
    this.commonProvider.PostMethod(environment.API_URL + Apiurl.getAreaCoordinates ,obj)
    .then((response: any) => {
        if(response.status == API_STATUS.success &&  response.data?.length > 0){
          this.map =[];
          this.mapData = [];
          this.mapData = response.data;
          // this._snackBar.open("Data Fetch Successfully!" ,'', {duration:duration.snackbar_duration })
        }else{
          this._snackBar.open("No data found!!!" ,'', {duration:duration.snackbar_duration })
          this.lat = 4.624335;
          this.lon = -74.063644;
        }
        this.setupMap();
    })
    .catch(err => { 
      this._snackBar.open("There is issue while fetching data!",'', {duration:duration.snackbar_duration })
    })
  }

  // function for getting filter data
  getFilteredData(){
    this.reloadMap()
    this.getAreaCoordinates();
  }

  // function for reload the map with clearing the layer
  reloadMap() {
     this.markersLayer.clearLayers();
     this.map.remove(); 
  }

  // function for setup the map
  setupMap(){
    //setup map co-ordinates
   if(this.mapData?.length > 0){
      this.lat = this.mapData[0].CenterLatitude;
      this.lon = this.mapData[0].CenterLongitude;
   }
    this.defaultLocation= L.LatLngExpression = [this.lat, this.lon]; 
    this.map = L.map('map',{fullscreenControl: true}).setView([this.lat, this.lon], this.defaultZoom);

    // set Default layer on map
    var overlays = {};
    L.control.layers(baselayers, overlays).addTo(this.map);
    baselayers["googleStreets"].addTo(this.map);
    
    
    this.drawnItems = new L.FeatureGroup();
    this.map.addLayer(this.drawnItems);
    this.addLegends();
    this.markersLayer = L.layerGroup().addTo(this.map);
    L.control.locate({
        position: 'topleft', // Set control position on the map
        strings: {
          title: 'Show me where I am!', // Tooltip text
        },
        drawCircle: true, // Draw a circle to indicate accuracy
        showPopup: true, // Show a popup with location information
        flyTo: true, 
        setView: true, 
        maxZoom: this.defaultZoom // Smooth transition to the user's location
      })
      .addTo(this.map);

      this.addDefaultLocationButton();
    // var options = {
    //   position: 'topright',
    //   draw: {
    //         // polyline: {
    //         //     shapeOptions: {
    //         //         color: '#f357a1',
    //         //         weight: 10
    //         //     }
    //         // },
    //         // polygon: {
    //         //     allowIntersection: false, // Restricts shapes to simple polygons
    //         //     drawError: {
    //         //         color: '#e1e100', // Color the shape will turn when intersects
    //         //         message: '<strong>Oh snap!<strong> you can\'t draw that!' // Message that will show when intersect
    //         //     },
    //         //     shapeOptions: {
    //         //         color: '#bada55'
    //         //     }
    //         // },
    //     circle: false,
    //     circlemarker: false,// Turns off this drawing tool
    //     //     rectangle: {
    //     //         shapeOptions: {
    //     //             clickable: false
    //     //         }
    //     //     },
       
    //   },
    //   drawControl:false,
    //   edit: {
    //     featureGroup: this.drawnItems, //REQUIRED!!
    //     // remove: false
    //   }

    // };

    // var drawControl = new L.Control.Draw(options);
    // this.map.addControl(drawControl);
   
    //setup Markers
    if(this.mapData?.length > 0){
      this.mapData.forEach((element:any) => {
        if(element.CenterLatitude != null && element.CenterLongitude != null){
          this.addMarker(element.CenterLatitude,element.CenterLongitude,element )
        }
      });
    }
   
  }

  // function for custom location  button on map which take user to default location when no data found
  addDefaultLocationButton(): void {
    // Create a custom control for resetting to the default location
    const defaultLocationControl = L.Control.extend({
      options: {
        position: 'topleft', // Position of the control
      },
      onAdd: () => {
        // Create a container for the control button
        const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-custom');
        container.style.backgroundColor = 'white';
        container.style.width = '34px';
        container.style.height = '34px';
        container.style.cursor = 'pointer';
        container.title = 'Locate the Area';

        // Add the button content
        container.innerHTML = `<svg width="26px" height="26px" style="padding: 4px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="🔍-Product-Icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g id="ic_fluent_my_location_24_regular" fill="#212121" fill-rule="nonzero"><path d="M12,2 C12.3796958,2 12.693491,2.28215388 12.7431534,2.64822944 L12.75,2.75 L12.7490685,4.53770881 L12.7490685,4.53770881 C16.292814,4.88757432 19.1124257,7.70718602 19.4632195,11.2525316 L19.5,11.25 L21.25,11.25 C21.6642136,11.25 22,11.5857864 22,12 C22,12.3796958 21.7178461,12.693491 21.3517706,12.7431534 L21.25,12.75 L19.4616558,12.7490368 L19.4616558,12.7490368 C19.1124257,16.292814 16.292814,19.1124257 12.7474684,19.4632195 L12.75,19.5 L12.75,21.25 C12.75,21.6642136 12.4142136,22 12,22 C11.6203042,22 11.306509,21.7178461 11.2568466,21.3517706 L11.25,21.25 L11.2509632,19.4616558 L11.2509632,19.4616558 C7.70718602,19.1124257 4.88757432,16.292814 4.53678051,12.7474684 L4.5,12.75 L2.75,12.75 C2.33578644,12.75 2,12.4142136 2,12 C2,11.6203042 2.28215388,11.306509 2.64822944,11.2568466 L2.75,11.25 L4.53770881,11.2509315 L4.53770881,11.2509315 C4.88757432,7.70718602 7.70718602,4.88757432 11.2525316,4.53678051 L11.25,4.5 L11.25,2.75 C11.25,2.33578644 11.5857864,2 12,2 Z M12,6 C8.6862915,6 6,8.6862915 6,12 C6,15.3137085 8.6862915,18 12,18 C15.3137085,18 18,15.3137085 18,12 C18,8.6862915 15.3137085,6 12,6 Z M12,8 C14.209139,8 16,9.790861 16,12 C16,14.209139 14.209139,16 12,16 C9.790861,16 8,14.209139 8,12 C8,9.790861 9.790861,8 12,8 Z" id="🎨-Color"></path></g></g></svg>`

        // Event listener for clicking the button
        container.onclick = () => {
          // Move the map back to the default location and zoom level
          this.map.setView(this.defaultLocation,this.defaultZoom);
        };

        // Return the container element
        return container;
      },
    });

    // Add the custom control to the map
    this.map.addControl(new defaultLocationControl());
  }

  // function for drawing polygon 
  drawPolygon(data:any,details:any){

    let myStyle = {
      // 1 >= to >= 0.6
      // 0.6 > to >= 0.3
      // 0.3 > to >= 0
      "color": (details.CombinedRisk <= 1 && details.CombinedRisk >= 0.6) ? "red" : 
      ((details.CombinedRisk < 0.6 && details.CombinedRisk >= 0.3) ? "yellow" : 
      (details.CombinedRisk < 0.3 && details.CombinedRisk >= 0) ? "green" : ''),
      "weight": 5,
      "opacity": 0.65
    };
    
    var layerPostalcodes=L.geoJSON(data, {style: myStyle});
    this.drawnItems.addLayer(layerPostalcodes).addTo(this.map);
    if(this.isFiletrClicked){
      this.isFiletrClicked = false;
    }
  }

  // function for adding marker(pins) to map
  addMarker(val1:any,val2:any,details:any){
    let icon = {
      icon: L.icon({
        iconSize: [ 25, 41 ],
        iconAnchor: [ 13, 0 ],
        // specify the path here
        iconUrl: "https://unpkg.com/leaflet@1.5.1/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.5.1/dist/images/marker-shadow.png",
     })
  };
    let mapMarker = L.marker([val1, val2], icon)
    mapMarker.bindPopup(`<h2><b>${details.AreaName}</b></h2>
                          <h4><i>${moment(details.date).format('MM-DD-YYYY')}</i></h4>
                          <h4><b>Combine Risk : </b>${details.CombinedRisk}</h4>
                          <h4><b>Ignition Risk : </b>${details.IgnitionRisk}</h4>
                          <h4><b>Spread Risk : </b>${details.SpreadRisk}</h4>
                          <h4><b>Reliability Index : </b>${details.ReliabilityIndex}</h4>
                          <h4><b>Confidence Combined Risk : </b>${details.ConfidenceCombinedRisk}</h4>
                          `);
                          // mapMarker.bindTooltip(`<h1>Hi</h1>`);
                            // mapMarker.on('click', (e:any) => {
                            // this.router.navigate(['/dashboard'])
                          // })
    mapMarker.addTo(this.map)
    this.drawPolygon({ type :details.GeometryType ,coordinates : details.GeometryCoordinates},details)
  }

  // function for adding legends to the map
  addLegends(){
    const legend = new (L.Control.extend({
      options: { position: 'bottomleft' }
    }));


    const vm = this;
    legend.onAdd = function (map:any) {
      const div = L.DomUtil.create('div', 'legend');
      div.innerHTML = `<h3><b>Legends</b></h3>
      <h4><b>Combined Risk Factors</b></h4>
      <i style="background:#ff0000"> &nbsp; &nbsp;</i> &nbsp; &nbsp; High(1 >= to >= 0.6) <br/>
      <i style="background:#ffff00"> &nbsp; &nbsp;</i> &nbsp; &nbsp;Medium (0.6 > to >= 0.3)<br/>
      <i style="background:#008000"> &nbsp; &nbsp;</i> &nbsp; &nbsp;Low (0.3 > to >= 0)<br/>`;
      
      return div;
    };
    legend.addTo(this.map);
  }

  // function for clearing the filters
  clearFilter(){
    this.mapForm.reset();
    this.reloadMap();
    this.getAreaCoordinates();
  }

}


