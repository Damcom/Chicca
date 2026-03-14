/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["chicca/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
