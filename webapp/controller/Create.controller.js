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

  return Controller.extend("ui5.demo.apps.controller.Create", {
    onInit: function () {
      this.getRouter().getRoute("create").attachPatternMatched(this._objectRouteMatched.bind(this));
    },
    _objectRouteMatched: function (oEvt) {
     this.bindView();
    },

     bindView : function(){
      var oModel= this.getModel();
      oModel.metadataLoaded().then(function(){
        var oContext = oModel.createEntry("Employee");
        this.getView().setBindingContext(oContext);
      }.bind(this));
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

		onSaveButtonPress: function(oEvent) {
        var oModel = this.getModel();
        if(oModel.hasPendingChanges()){
          oModel.submitChanges();
          window.history.go(-1);
        }
		}
 });
});