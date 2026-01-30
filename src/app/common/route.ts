export const Apiurl = {
  // CSV upload
  uploadCSV: 'fileUpload/upload',
  getFileLog: 'fileUpload/filelogs',
  getFileDetails: 'fileUpload/file-detail/',
  deleteFile: 'fileUpload/fileDelete/',

  // Map Visualization
  getAreaCoordinates: 'mapVisualization/getAreaCoordinatesDetails',
  getAreaList: 'mapVisualization/getAreaList',
  getDateList: 'mapVisualization/getDateList',

  // Dashboard
  getRiskDataByArea: 'dashboard/getRiskDataForAreas',
  getRiskDataByDate: 'dashboard/getAverageRisksByDate',
  getRiskTableData: 'dashboard/getAreaDetails',
  getHeatMapData: 'dashboard/getHeatMapData',
  getRiskDataByAreaAndDate: 'dashboard/getRiskByAreas',

  // Per factor Analysis
  getFactorAnalysisData: 'perFactorAnalysis/getFactorAnalysisDetails',

  // authentication
  login: 'auth/login',
  logout: 'auth/logout',
};
