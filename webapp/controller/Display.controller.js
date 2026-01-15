sap.ui.define([
  './BaseController.controller',
  'sap/m/MessageToast',
  'sap/ui/model/Filter',
  'sap/ui/model/FilterOperator',
  'sap/ui/model/Sorter',
  "sap/ui/core/routing/History"
], function (Controller,
	MessageToast,
	Filter,
	FilterOperator,
	Sorter,
	History) {
  'use strict';

  return Controller.extend("ui5.demo.apps.controller.Display", {
    onInit: function () {
       this.getRouter().getRoute("display").attachPatternMatched(this._objectRouteMatched.bind(this));

    },
     _objectRouteMatched: function (oEvt) {
      var oParams = oEvt.getParameter("arguments"),
          sEmployeeId = oParams.employeeID;
          this.bindView(sEmployeeId);
    },
    bindView : function(sEmployeeId){
      var oModel= this.getModel();
      oModel.metadataLoaded().then(function(){
        var sContextPath = "/"+oModel.createKey("Employee",{
          ID : sEmployeeId
        });
        this.getView().bindElement(sContextPath);
      }.bind(this));
    },

     formatPhoto : function(photo){
      if(photo)
      {
            var oReutrn =  "data:image/png;base64," + photo.substring(104)
            return oReutrn;
      }
     },
    
    onPageNavButtonPress:function(){
      const oHistory = History.getInstance();
			const sPreviousHash = oHistory.getPreviousHash();

			if (sPreviousHash !== undefined) {
				window.history.go(-1);
			} else {
				const oRouter = this.getOwnerComponent().getRouter();
				oRouter.navTo("", {});
			}
    },
     onSaveEmployee:function(){
       var oModel = this.getModel();
        if(oModel.hasPendingChanges()){
          oModel.submitChanges();
          window.history.go(-1);
        }
    },
    onDeleteButton:function(){
         var oModel = this.getModel(),
          sPath = this.getView().getBindingContext().getPath();
          oModel.remove(sPath,{
            success : function(){
               window.history.go(-1);
            }
          })
    }
   
 });
});