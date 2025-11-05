/*global QUnit*/

sap.ui.define([
	"naruto/project3/controller/mulview.controller"
], function (Controller) {
	"use strict";

	QUnit.module("mulview Controller");

	QUnit.test("I should test the mulview controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
