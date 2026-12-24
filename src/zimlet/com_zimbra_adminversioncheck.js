/*
 * ***** BEGIN LICENSE BLOCK *****
 * Zimbra Collaboration Suite Server
 * Copyright (C) 2009, 2010, 2011, 2012, 2013, 2014, 2016 Synacor, Inc.
 *
 * The contents of this file are subject to the Common Public Attribution License Version 1.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at: https://www.zimbra.com/license
 * The License is based on the Mozilla Public License Version 1.1 but Sections 14 and 15
 * have been added to cover use of software over a computer network and provide for limited attribution
 * for the Original Developer. In addition, Exhibit A has been modified to be consistent with Exhibit B.
 *
 * Software distributed under the License is distributed on an "AS IS" basis,
 * WITHOUT WARRANTY OF ANY KIND, either express or implied.
 * See the License for the specific language governing rights and limitations under the License.
 * The Original Code is Zimbra Open Source Web Client.
 * The Initial Developer of the Original Code is Zimbra, Inc.  All rights to the Original Code were
 * transferred by Zimbra, Inc. to Synacor, Inc. on September 14, 2015.
 *
 * All portions of the code are Copyright (C) 2009, 2010, 2011, 2012, 2013, 2014, 2016 Synacor, Inc. All Rights Reserved.
 * ***** END LICENSE BLOCK *****
 */
if(ZaSettings && ZaSettings.EnabledZimlet["com_zimbra_adminversioncheck"]){
if(window.console && window.console.log) console.log("Start loading com_zimbra_adminversioncheck.js");
function ZaVersionCheck() {
	ZaItem.call(this,"ZaVersionCheck");
	this.attrs = new Object();
	this.attrsToGet = [ZaVersionCheck.A_zimbraVersionCheckLastAttempt,
		ZaVersionCheck.A_zimbraVersionCheckLastSuccess,
		ZaVersionCheck.A_zimbraVersionCheckNotificationEmail,
		ZaVersionCheck.A_zimbraVersionCheckInterval,
		ZaVersionCheck.A_zimbraVersionCheckServer,
		ZaVersionCheck.A_zimbraVersionCheckURL]
};
ZaVersionCheck.prototype = new ZaItem;
ZaVersionCheck.prototype.constructor = ZaVersionCheck;
ZaVersionCheck.prototype.errorMsg = "";
ZaVersionCheck.prototype.isAvailable = false;
// URL to direct to downloads
// TODO: Figure out if this can be moved to a properties file
// OLD: ZaVersionCheck.downloadUrl = "https://www.zimbra.com/community/downloads.html";
ZaVersionCheck.downloadUrl = "https://www.zimbra.com/downloads/ne-downloads.html";

ZaItem.loadMethods["ZaVersionCheck"] = new Array();
ZaItem.modifyMethods["ZaVersionCheck"] = new Array();

ZaOperation.VERSION_CHECK = ++ZA_OP_INDEX;
ZaVersionCheck.INVALID_VC_RESPONSE = "versioncheck.INVALID_VC_RESPONSE";
//constants
ZaVersionCheck.A_zimbraVersionCheckLastAttempt = "zimbraVersionCheckLastAttempt";
ZaVersionCheck.A_zimbraVersionCheckLastSuccess = "zimbraVersionCheckLastSuccess";
//ZaVersionCheck.A_zimbraVersionCheckLastResponse = "zimbraVersionCheckLastResponse";
ZaVersionCheck.A_zimbraVersionCheckNotificationEmail = "zimbraVersionCheckNotificationEmail";
ZaVersionCheck.A_zimbraVersionCheckSendNotifications = "zimbraVersionCheckSendNotifications";
ZaVersionCheck.A_zimbraVersionCheckNotificationEmailFrom = "zimbraVersionCheckNotificationEmailFrom";
ZaVersionCheck.A_zimbraVersionCheckNotificationSubject = "zimbraVersionCheckNotificationSubject";
ZaVersionCheck.A_zimbraVersionCheckNotificationBody = "zimbraVersionCheckNotificationBody";
ZaVersionCheck.A_zimbraVersionCheckInterval = "zimbraVersionCheckInterval";
ZaVersionCheck.A_zimbraVersionCheckServer = "zimbraVersionCheckServer";
ZaVersionCheck.A_zimbraVersionCheckURL = "zimbraVersionCheckURL";
ZaVersionCheck.A_zimbraVersionCheckUpdates = "updates";
ZaVersionCheck.A_zimbraVersionCheckUpdateType = "type";
ZaVersionCheck.A_zimbraVersionCheckUpdateCritical = "critical";
ZaVersionCheck.A_zimbraVersionCheckUpdateVersion = "version";
ZaVersionCheck.A_zimbraVersionCheckUpdateBuildtype = "buildtype";
ZaVersionCheck.A_zimbraVersionCheckUpdateUpdateURL = "updateURL";
ZaVersionCheck.A_zimbraVersionCheckUpdateDescription = "description";
ZaVersionCheck.A_zimbraVersionCheckUpdateShortversion = "shortversion";
ZaVersionCheck.A_zimbraVersionCheckUpdateReleaseNotesURL = "releaseNotesURL";
ZaVersionCheck.A_zimbraVersionCheckUpdateRelease = "release";

if(ZaSettings) {
	ZaSettings.SOFTWARE_UPDATES_VIEW = "softwareUpdatesView";
	ZaSettings.ALL_UI_COMPONENTS.push({ value: ZaSettings.SOFTWARE_UPDATES_VIEW, label: com_zimbra_adminversioncheck.UI_Comp_versionCheck });
	ZaSettings.OVERVIEW_TOOLS_ITEMS.push(ZaSettings.SOFTWARE_UPDATES_VIEW);
	ZaSettings.VIEW_RIGHTS [ZaSettings.SOFTWARE_UPDATES_VIEW] = "adminConsoleSoftwareUpdatesRights";
}

ZaVersionCheck.myXModel = {	items:[
	{id:ZaVersionCheck.A_zimbraVersionCheckLastAttempt, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckLastAttempt, type: _DATETIME_},
    {id:ZaVersionCheck.A_zimbraVersionCheckLastSuccess, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckLastSuccess, type: _DATETIME_},
    {id:ZaVersionCheck.A_zimbraVersionCheckNotificationEmail, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckNotificationEmail, type: _STRING_},
    {id:ZaVersionCheck.A_zimbraVersionCheckNotificationEmailFrom, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckNotificationEmailFrom, type: _STRING_},
    {id:ZaVersionCheck.A_zimbraVersionCheckNotificationSubject, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckNotificationSubject, type: _STRING_},
    {id:ZaVersionCheck.A_zimbraVersionCheckNotificationBody, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckNotificationBody, type: _STRING_},
    {id:ZaVersionCheck.A_zimbraVersionCheckSendNotifications, ref:"attrs/" +  ZaVersionCheck.A_zimbraVersionCheckSendNotifications,  type:_ENUM_, choices: ZaModel.BOOLEAN_CHOICES},        
    {id:ZaVersionCheck.A_zimbraVersionCheckServer, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckServer, type: _STRING_},
	{id:ZaVersionCheck.A_zimbraVersionCheckURL, ref:"attrs/" + ZaVersionCheck.A_zimbraVersionCheckURL, type: _STRING_},
	{id:ZaVersionCheck.A_zimbraVersionCheckInterval, type:_MLIFETIME_, ref:"attrs/"+ZaVersionCheck.A_zimbraVersionCheckInterval},
	{id:ZaVersionCheck.A_zimbraVersionCheckUpdates, type:_LIST_, listItem:
		{type:_OBJECT_, 
			items: [
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateType, type:_STRING_},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateCritical, type:_ENUM_, choices: ZaModel.BOOLEAN_CHOICES2},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateVersion, type:_STRING_},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateBuildtype, type:_STRING_},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateUpdateURL, type:_STRING_},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateDescription, type:_STRING_},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateShortversion, type:_STRING_},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateReleaseNotesURL, type:_STRING_},
				{id:ZaVersionCheck.A_zimbraVersionCheckUpdateRelease, type:_STRING_}
			]
		}
	}
]};

// Parse an update into the keys the update feed orders by: major.minor.micro, then build number.
ZaVersionCheck.parseUpdateVersion = function(update) {
	var version = String(update.version || "");
	var segments = version.split("_");
	var base = update.shortversion ? String(update.shortversion) : segments[0];
	var nums = [];
	var baseParts = base.replace(/^v/i, "").split(".");
	for (var i = 0; i < 3; i++) {
		nums.push(parseInt(baseParts[i], 10) || 0);
	}
	var build = 0;
	if (segments.length > 2) {
		var buildMatch = /^\d+/.exec(segments[segments.length - 1]);
		build = buildMatch ? parseInt(buildMatch[0], 10) : 0;
	}
	nums.push(build);
	return nums;
};

// Compare two updates by major, minor, micro and build number.
ZaVersionCheck.compareUpdates = function(u1, u2) {
	var p1 = ZaVersionCheck.parseUpdateVersion(u1);
	var p2 = ZaVersionCheck.parseUpdateVersion(u2);
	for (var i = 0; i < p1.length; i++) {
		if (p1[i] < p2[i]) return -1;
		if (p1[i] > p2[i]) return 1;
	}
	return 0;
};

// Pick the newest update from the list returned by the server.
ZaVersionCheck.selectEligibleUpdate = function(updates) {
	if (!updates || !updates.length) return null;
	var best = null;
	for (var i = 0; i < updates.length; i++) {
		var candidate = updates[i];
		if (!candidate || !candidate.version) continue;
		if (!best || ZaVersionCheck.compareUpdates(best, candidate) < 0) {
			best = candidate;
		}
	}
	return best;
};

// Use the selected update when available, or choose one from the update list.
ZaVersionCheck.getEligibleUpdate = function(instance) {
	if (!instance) return null;
	return instance.eligibleUpdate || ZaVersionCheck.selectEligibleUpdate(instance[ZaVersionCheck.A_zimbraVersionCheckUpdates]);
};

// Add the update version to the localized banner message.
ZaVersionCheck.formatBannerMessage = function(updateObj) {
	if (!updateObj || (!updateObj.shortversion && !updateObj.version)) return "";
	var version = AjxStringUtil.htmlEncode(updateObj.shortversion || updateObj.version);
	return AjxMessageFormat.format(com_zimbra_adminversioncheck.UpdatesAreAvailable, [version]);
};

ZaVersionCheck.isMicroOrPatchRelease = function(updateObj) {
	if (!updateObj || !updateObj.type) return false;
	var t = String(updateObj.type).toLowerCase();
	return t === "micro" || t === "patch";
};

ZaVersionCheck.TRUSTED_URL_REGEX = /^https:\/\/([a-zA-Z0-9-]+\.)*zimbra\.com(?:[\/?#]|$)/i;

ZaVersionCheck.sanitizeExternalUrl = function(rawUrl) {
	if (!rawUrl) return "";
	var trimmed = String(rawUrl).replace(/^\s+|\s+$/g, "");
	return ZaVersionCheck.TRUSTED_URL_REGEX.test(trimmed) ? trimmed : "";
};

// Gather the message and links shared by the update banners.
ZaVersionCheck.getUpdateBannerInfo = function(updateObj) {
		if (!updateObj) {
		return { message: "", releaseNotesURL: "", downloadUrl: "" };
	}
	var hideDownload = ZaVersionCheck.isMicroOrPatchRelease(updateObj);
	var safeReleaseNotesUrl = ZaVersionCheck.sanitizeExternalUrl(updateObj.releaseNotesURL) || "";
	var safeDownloadUrl = hideDownload
		? ""
		: ZaVersionCheck.sanitizeExternalUrl(updateObj.updateURL || ZaVersionCheck.downloadUrl);
	return {
		message: ZaVersionCheck.formatBannerMessage(updateObj || ZaVersionCheck.downloadUrl),
		releaseNotesURL: safeReleaseNotesUrl,
		downloadUrl: safeDownloadUrl
	};
};

ZaVersionCheck.getAttemptTime =
function (serverStr) {
	if (serverStr) {
		return ZaItem.formatServerTime(serverStr);
	}else{
		return com_zimbra_adminversioncheck.Never;
	}
}

ZaVersionCheck.checkNow = function() {
	var params, soapDoc;
	soapDoc = AjxSoapDoc.create("BatchRequest", "urn:zimbra");
    soapDoc.setMethodAttribute("onerror", "continue");
	
	var versionCheck = soapDoc.set("VersionCheckRequest", null, null, ZaZimbraAdmin.URN);
	versionCheck.setAttribute("action","check");

	try {
		params = new Object();
		params.soapDoc = soapDoc;	
		var reqMgrParams ={
			controller:ZaApp.getInstance().getCurrentController()
		}
		var respObj = ZaRequestMgr.invoke(params, reqMgrParams);
		if(respObj.isException && respObj.isException()) {
			ZaApp.getInstance().getCurrentController()._handleException(respObj.getException(), "ZaVersionCheck.checkNow", null, false);
		    hasError  = true ;
        } else if(respObj.Body.BatchResponse.Fault) {
			var fault = respObj.Body.BatchResponse.Fault;
			if(fault instanceof Array)
				fault = fault[0];
			
			if (fault) {
				// JS response with fault
				var ex = ZmCsfeCommand.faultToEx(fault);
				ZaApp.getInstance().getCurrentController()._handleException(ex,"ZaVersionCheck.checkNow", null, false);
                hasError = true ;
            }
		} 
	} catch (ex) {
		//show the error and go on
		//we should not stop the Account from loading if some of the information cannot be acces
		ZaApp.getInstance().getCurrentController()._handleException(ex, "ZaVersionCheck.loadMethod", null, false);
    }		
}

ZaVersionCheck.loadMethod = 
function(by, val) {
	var params, soapDoc;
	soapDoc = AjxSoapDoc.create("BatchRequest", "urn:zimbra");
    soapDoc.setMethodAttribute("onerror", "continue");
    var getConfigDoc = soapDoc.set("GetAllConfigRequest", null, null, ZaZimbraAdmin.URN);	
	if(!this.getAttrs.all && !AjxUtil.isEmpty(this.attrsToGet)) {
		getConfigDoc.setAttribute("attrs", this.attrsToGet.join(","));
	}	

	var versionCheck = soapDoc.set("VersionCheckRequest", null, null, ZaZimbraAdmin.URN);
	versionCheck.setAttribute("action","status");
	this.errorMsg = "";
	this.isAvailable = false;
	this.eligibleUpdate = null;
	this[ZaVersionCheck.A_zimbraVersionCheckUpdates] = [];

	try {
		params = new Object();
		params.soapDoc = soapDoc;
		var reqMgrParams ={
			controller:ZaApp.getInstance().getCurrentController()
		}
		var respObj = ZaRequestMgr.invoke(params, reqMgrParams);
		if(respObj.isException && respObj.isException()) {
			var ex = respObj.getException();
			//ZaApp.getInstance().getCurrentController()._handleException(ex, "ZaVersionCheck.loadMethod", null, false);
			throw ex;
		} else if(respObj.Body.BatchResponse.Fault) {
			var fault = respObj.Body.BatchResponse.Fault;
			if(fault instanceof Array)
				fault = fault[0];
			
			if (fault) {
				// JS response with fault
				var ex = ZmCsfeCommand.faultToEx(fault);
				//ZaApp.getInstance().getCurrentController()._handleException(ex,"ZaVersionCheck.loadMethod", null, false);
				this.errorMsg = ex.getErrorMsg();
				//get the error msg then go on to read the configuration from server with all effort
			}
		} 
		var batchResp = respObj.Body.BatchResponse;
			
		if(batchResp.GetAllConfigResponse) {
			resp = batchResp.GetAllConfigResponse[0];
			this.initFromJS(resp);
		}

		if(batchResp.VersionCheckResponse) {
			var resp = batchResp.VersionCheckResponse[0];
			if(resp && resp.versionCheck && resp.versionCheck[0] && resp.versionCheck[0].updates) {
				if(resp.versionCheck[0].updates instanceof Array && resp.versionCheck[0].updates.length>0 && 
				resp.versionCheck[0].updates[0].update && resp.versionCheck[0].updates[0].update.length>0) {
					var cnt = resp.versionCheck[0].updates[0].update.length;
					for(var i = 0; i< cnt; i++) {
						this[ZaVersionCheck.A_zimbraVersionCheckUpdates].push(resp.versionCheck[0].updates[0].update[i]);
					}
					this.eligibleUpdate = ZaVersionCheck.selectEligibleUpdate(this[ZaVersionCheck.A_zimbraVersionCheckUpdates]);
					this.isAvailable = Boolean(this.eligibleUpdate);
				}
			}
		}
				
			
	} catch (ex) {
		//no show the error now and go on
		//we should not stop the Account from loading if some of the information cannot be acces
		//ZaApp.getInstance().getCurrentController()._handleException(ex, "ZaVersionCheck.loadMethod", null, false);
		this.errorMsg = ex.getErrorMsg();
    }
}
ZaItem.loadMethods["ZaVersionCheck"].push(ZaVersionCheck.loadMethod);

ZaVersionCheck.modifyMethod = function (mods) {
	var soapDoc = AjxSoapDoc.create("ModifyConfigRequest", ZaZimbraAdmin.URN, null);
	for (var aname in mods) {
		//multy value attribute
		if(mods[aname] instanceof Array) {
			var cnt = mods[aname].length;
			if(cnt > 0) {
				for(var ix=0; ix <cnt; ix++) {
					if(mods[aname][ix] instanceof String)
						var attr = soapDoc.set("a", mods[aname][ix].toString());
					else if(mods[aname][ix] instanceof Object)
						var attr = soapDoc.set("a", mods[aname][ix].toString());
					else 
						var attr = soapDoc.set("a", mods[aname][ix]);
						
					attr.setAttribute("n", aname);
				}
			} 
			else {
				var attr = soapDoc.set("a");
				attr.setAttribute("n", aname);
			}
		} else {
			var attr = soapDoc.set("a", mods[aname]);
			attr.setAttribute("n", aname);
		}
	}
	var command = new ZmCsfeCommand();
	var params = new Object();
	params.soapDoc = soapDoc;
	params.noAuthToken = true;	
	command.invoke(params);
}
ZaItem.modifyMethods["ZaVersionCheck"].push(ZaVersionCheck.modifyMethod);

ZaZimbraAdmin._VERSION_CHECK_VIEW = ZaZimbraAdmin.VIEW_INDEX++;

ZaApp.prototype.getVersionCheckViewController =
function() {
	if (this._controllers[ZaZimbraAdmin._VERSION_CHECK_VIEW] == null)
		this._controllers[ZaZimbraAdmin._VERSION_CHECK_VIEW] = new ZaVersionCheckViewController(this._appCtxt, this._container);
	return this._controllers[ZaZimbraAdmin._VERSION_CHECK_VIEW];
}

ZaVersionCheck.versionCheckTreeListener = function (ev) {
	var versionCheck = new ZaVersionCheck();
	
	if(ZaApp.getInstance().getCurrentController()) {
		ZaApp.getInstance().getCurrentController().switchToNextView(ZaApp.getInstance().getVersionCheckViewController(),ZaVersionCheckViewController.prototype.show, [versionCheck]);
	} else {					
		ZaApp.getInstance().getVersionCheckViewController().show(versionCheck);
	}
}

ZaVersionCheck.versionCheckTreeModifier = function (tree) {
	var overviewPanelController = this ;
	if (!overviewPanelController) throw new Exception("ZaCert.versionCheckTreeModifier: Overview Panel Controller is not set.");	
	if(ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.SOFTWARE_UPDATES_VIEW] || ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.CARTE_BLANCHE_UI]) {
        if (!appNewUI) {
            if(!this._toolsTi) {
                this._toolsTi = new DwtTreeItem(tree, null, null, null, null, "overviewHeader");
                this._toolsTi.enableSelection(false);
                this._toolsTi.setText(ZaMsg.OVP_tools);
                this._toolsTi.setData(ZaOverviewPanelController._TID, ZaZimbraAdmin._TOOLS);
            }

            this._versionCheckTi = new DwtTreeItem({parent:this._toolsTi,className:"AdminTreeItem"});
            this._versionCheckTi.setText(com_zimbra_adminversioncheck.OVP_versionCheck);
            this._versionCheckTi.setImage("AdminRefresh");
            this._versionCheckTi.setData(ZaOverviewPanelController._TID, ZaZimbraAdmin._VERSION_CHECK_VIEW);
        } else {
            var parentPath = ZaTree.getPathByArray([ZaMsg.OVP_home, ZaMsg.OVP_toolMig]);

            var ti = new ZaTreeItemData({
                                    parent:parentPath,
                                    id:ZaId.getTreeItemId(ZaId.PANEL_APP,"magHV",null, "VersionCheckHV"),
                                    text: com_zimbra_adminversioncheck.OVP_versionCheck,
                                    mappingId: ZaZimbraAdmin._VERSION_CHECK_VIEW});
            tree.addTreeItemData(ti);
        }
		if(ZaOverviewPanelController.overviewTreeListeners) {
			ZaOverviewPanelController.overviewTreeListeners[ZaZimbraAdmin._VERSION_CHECK_VIEW] = ZaVersionCheck.versionCheckTreeListener;
		}
	}
}

if(ZaOverviewPanelController.treeModifiers)
	ZaOverviewPanelController.treeModifiers.push(ZaVersionCheck.versionCheckTreeModifier);

if (ZaHome && ZaHome.myXModel) {
    ZaHome.A2_versionUpdateAvailable = "versionUpdateAvailable";
    ZaHome.A2_updateMessage = "A2_updateMessage";
	ZaHome.A2_releaseNotesURL = "A2_releaseNotesURL";
	ZaHome.A2_downloadUrl = "A2_downloadUrl";
    ZaHome.myXModel.items.push(
        {id:ZaHome.A2_versionUpdateAvailable, type:_ENUM_, ref: "attrs/" + ZaHome.A2_versionUpdateAvailable, choices: ZaModel.BOOLEAN_CHOICES}
    );
    ZaHome.myXModel.items.push(
        {id:ZaHome.A2_updateMessage, type:_STRING_, ref: "attrs/" + ZaHome.A2_updateMessage},
        {id:ZaHome.A2_releaseNotesURL, type:_STRING_, ref: "attrs/" + ZaHome.A2_releaseNotesURL},
        {id:ZaHome.A2_downloadUrl, type:_STRING_, ref: "attrs/" + ZaHome.A2_downloadUrl}
    );
    ZaHome.updateVersionInfo = function(vc) {
        this.attrs[ZaHome.A2_versionUpdateAvailable] = false;
        this.attrs[ZaHome.A2_updateMessage] = "";
        this.attrs[ZaHome.A2_releaseNotesURL] = "";
        this.attrs[ZaHome.A2_downloadUrl] = "";

        if (vc.isAvailable && vc.eligibleUpdate) {
            var banner = ZaVersionCheck.getUpdateBannerInfo(vc.eligibleUpdate);
            this.attrs[ZaHome.A2_versionUpdateAvailable] = true;
            this.attrs[ZaHome.A2_updateMessage] = banner.message;
            this.attrs[ZaHome.A2_releaseNotesURL] = banner.releaseNotesURL;
            this.attrs[ZaHome.A2_downloadUrl] = banner.downloadUrl;
        }
    };

    // Load the update message and links for the home page.
    ZaHome.loadVersionMethod =
    function () {
        var vc = this._versionCheckForRefresh;
        if (!vc) {
            vc = new ZaVersionCheck();
            vc.load();
        }
        ZaHome.updateVersionInfo.call(this, vc);
    }
    ZaItem.loadMethods["ZaHome"].push(ZaHome.loadVersionMethod);
}

if(ZaTabView.XFormModifiers["ZaHomeXFormView"]) {

    ZaHomeXFormView.onViewVersionUpdate = function(ev) {
        var tree = ZaZimbraAdmin.getInstance().getOverviewPanelController().getOverviewPanel().getFolderTree();
        var path = ZaTree.getPathByArray([ZaMsg.OVP_home, ZaMsg.OVP_toolMig, com_zimbra_adminversioncheck.OVP_versionCheck]);
        tree.setSelectionByPath(path, false);
    }

    ZaHomeXFormView.onOpenReleaseNotes = function() {
        var instance = this.getInstance ? this.getInstance() : null;
        var url = ZaVersionCheck.sanitizeExternalUrl(
            instance && instance.attrs ? instance.attrs[ZaHome.A2_releaseNotesURL] : ""
        );
        if (url) window.open(url, "_blank", "noopener,noreferrer");
    };

    ZaHomeXFormView.onOpenDownloadPackage = function() {
        var instance = this.getInstance ? this.getInstance() : null;
        var url = ZaVersionCheck.sanitizeExternalUrl(
            (instance && instance.attrs && instance.attrs[ZaHome.A2_downloadUrl]) || ZaVersionCheck.downloadUrl
        );
        if (url) window.open(url, "_blank", "noopener,noreferrer");
    };

	// Add the update banner to the home page.
	ZaVersionCheck.HomeXFormModifier = function(xFormObject) {
    if (ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.SOFTWARE_UPDATES_VIEW] || ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.CARTE_BLANCHE_UI]) {
        var infoBannerItem = ZaHomeXFormView.getInfoPanelItem(xFormObject);

        if (infoBannerItem && infoBannerItem.items) {
            infoBannerItem.items.push({
                type: _GROUP_,
                numCols: 3,
                colSpan: "*",
                colSizes: ["2%", "70%", "28%"],
                tableCssClass: "DwtAlert DwtAlertInfo",
                tableCssStyle: "width: 98%; margin: 0 auto; padding: 8px 12px; box-sizing: border-box; font-weight: unset",
                visibilityChecks: [[XForm.checkInstanceValue, ZaHome.A2_versionUpdateAvailable, true]],
                visibilityChangeEventSources: [ZaHome.A2_versionUpdateAvailable],
                items: [
                    {
                        type: _OUTPUT_,
                        ref: ZaHome.A2_versionUpdateAvailable,
                        getDisplayValue: function(value) {
                            if (value) {
                                return AjxImg.getImageHtml("Information");
                            }
                        }
                    },
                    {
                        type: _OUTPUT_,
                        ref: ZaHome.A2_updateMessage
                    },
                    {
                        type: _GROUP_,
                        numCols: 2,
                        colSizes: ["auto", "auto"],
                        containerCssStyle: "text-align: right; white-space: nowrap;",
                        cssStyle: "margin-left: auto;",
						tableCssStyle: "margin-left: auto;",
                        items: [
                            {
                                type: _OUTPUT_,
                                value: com_zimbra_adminversioncheck.LBL_ReleaseNotes,
                                visibilityChecks: [[XForm.checkInstanceValueNotEmty, ZaHome.A2_releaseNotesURL]],
								visibilityChangeEventSources: [ZaHome.A2_releaseNotesURL],
                                containerCssStyle: "cursor:pointer; color:#369; padding-left: 16px; white-space: nowrap;",
                                onClick: ZaHomeXFormView.onOpenReleaseNotes
                            },
                            {
                                type: _OUTPUT_,
                                value: com_zimbra_adminversioncheck.LBL_DownloadPackage,
                                visibilityChecks: [[XForm.checkInstanceValueNotEmty, ZaHome.A2_downloadUrl]],
                                visibilityChangeEventSources: [ZaHome.A2_downloadUrl],
                                containerCssStyle: "cursor:pointer; color:#369; padding-left: 16px; white-space: nowrap;",
                                onClick: ZaHomeXFormView.onOpenDownloadPackage
                            }
                        ]
                    }
                ]
            });
        }
    }
};

    ZaTabView.XFormModifiers["ZaHomeXFormView"].push(ZaVersionCheck.HomeXFormModifier);
}


if (ZaTask && ZaTask.myXModel){
	ZaTask.A2_versionCanBeShown = "versionCanBeShownForTask";
	ZaTask.A2_versionUpdateAvailable = "versionUpdateAvailableForTask";
	ZaTask.A2_versionHasError = "versionHasError";
	ZaTask.A2_versionUpdateMessage = "updateMessageForTask";
	ZaTask.A2_versionReleaseNotesURL = "releaseNotesURLForTask";
	ZaTask.A2_versionDownloadUrl = "downloadUrlForTask";
	ZaTask.myXModel.items.push(
	    {id:ZaTask.A2_versionUpdateAvailable, type:_ENUM_, ref: "attrs/" + ZaTask.A2_versionUpdateAvailable, choices: ZaModel.BOOLEAN_CHOICES}
	);
	ZaTask.myXModel.items.push(
	    {id:ZaTask.A2_versionUpdateMessage, type:_STRING_, ref: "attrs/" + ZaTask.A2_versionUpdateMessage},
	    {id:ZaTask.A2_versionReleaseNotesURL, type:_STRING_, ref: "attrs/" + ZaTask.A2_versionReleaseNotesURL},
	    {id:ZaTask.A2_versionDownloadUrl, type:_STRING_, ref: "attrs/" + ZaTask.A2_versionDownloadUrl}
	);
	ZaTask.myXModel.items.push({id: ZaTask.A2_versionCanBeShown, type:_ENUM_, choices: ZaModel.BOOLEAN_CHOICES, defaultValue: false});
	ZaTask.myXModel.items.push({id: ZaTask.A2_versionHasError, type:_ENUM_, choices: ZaModel.BOOLEAN_CHOICES, defaultValue: false});

	if (ZaTabView.XFormModifiers["ZaTaskContentView"] != null) {
		ZaTask.loadVersionMethod =
		function () {
		    this.attrs[ZaTask.A2_versionUpdateAvailable] = false;
		    this.attrs[ZaTask.A2_versionUpdateMessage] = "";
		    this.attrs[ZaTask.A2_versionReleaseNotesURL] = "";
		    this.attrs[ZaTask.A2_versionDownloadUrl] = "";
		}
		ZaItem.loadMethods["ZaTask"].push(ZaTask.loadVersionMethod);

		// Open the release notes linked from the task notification.
		ZaVersionCheck.goToReleaseNotesURL = function() {
			var taskController = ZaZimbraAdmin.getInstance().getTaskController();
			var url = ZaVersionCheck.sanitizeExternalUrl(
				taskController.getInstanceValue(ZaTask.A2_versionReleaseNotesURL)
			);
			if (url) window.open(url, "_blank", "noopener,noreferrer");
		}

		// Open the update download linked from the task notification.
		ZaVersionCheck.goToDownloadUrl = function(){
			var taskController = ZaZimbraAdmin.getInstance().getTaskController();
			var url = ZaVersionCheck.sanitizeExternalUrl(
				taskController.getInstanceValue(ZaTask.A2_versionDownloadUrl) || ZaVersionCheck.downloadUrl
			);
			if (url) window.open(url, "_blank", "noopener,noreferrer");
		}

		ZaVersionCheck.taskContentViewXFormModifier = function(xFormObject) {
			if( !ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.SOFTWARE_UPDATES_VIEW] &&
				!ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.CARTE_BLANCHE_UI]) {
				return;
			}

			var board = ZaTaskContentView.getNotificationBoard(xFormObject);
			board.items.push(
				{type: _GROUP_, numCols:1, width: "98%", //100%
					visibilityChecks:[[XForm.checkInstanceValue, ZaTask.A2_versionCanBeShown, true]],
					visibilityChangeEventSources:[ZaTask.A2_versionCanBeShown],
					items:[
						{type: _GROUP_, numCols:2, colSizes:["20px", "*"],
							cssStyle: "padding-left:5px; padding-top:8px;",
							items:[
								{type:_OUTPUT_, valign:_TOP_, ref:ZaTask.A2_versionHasError, bmolsnr: true,
									getDisplayValue: function (value){
										if (value) {
											return AjxImg.getImageHtml ("Warning");
										} else {
											return AjxImg.getImageHtml ("Information");
										}
									}
								},
								{type:_OUTPUT_, ref: ZaTask.A2_versionUpdateMessage,
									cssStyle:"padding-left:5px;", bmolsnr: true
								}]
						},
						{type:_OUTPUT_, align:_RIGHT_, value:com_zimbra_adminversioncheck.LBL_ViewUpdate,
							visibilityChecks:[[XForm.checkInstanceValue, ZaTask.A2_versionHasError, true]],
							visibilityChangeEventSources:[ZaTask.A2_versionHasError],
							containerCssClass: "ZaLinkedItem",
							onClick: ZaHomeXFormView.onViewVersionUpdate
						},
						{type:_OUTPUT_, align:_RIGHT_, value:com_zimbra_adminversioncheck.LBL_ReleaseNotes,
							visibilityChecks:[[XForm.checkInstanceValue, ZaTask.A2_versionHasError, false],
								[XForm.checkInstanceValue, ZaTask.A2_versionUpdateAvailable, true],
								[XForm.checkInstanceValueNotEmty, ZaTask.A2_versionReleaseNotesURL]],
							visibilityChangeEventSources:[ZaTask.A2_versionHasError, ZaTask.A2_versionUpdateAvailable, ZaTask.A2_versionReleaseNotesURL],
							containerCssClass: "ZaLinkedItem",
							onClick: ZaVersionCheck.goToReleaseNotesURL
						},
						{type:_OUTPUT_, align:_RIGHT_, value:com_zimbra_adminversioncheck.LBL_DownloadPackage,
							visibilityChecks:[[XForm.checkInstanceValue, ZaTask.A2_versionHasError, false],
								[XForm.checkInstanceValue, ZaTask.A2_versionUpdateAvailable, true],
								[XForm.checkInstanceValueNotEmty, ZaTask.A2_versionDownloadUrl]],
							visibilityChangeEventSources:[ZaTask.A2_versionHasError, ZaTask.A2_versionUpdateAvailable, ZaTask.A2_versionDownloadUrl],
							containerCssClass: "ZaLinkedItem",
							onClick: ZaVersionCheck.goToDownloadUrl
						},
						{type:_SPACER_, height:5}
					]
				}
			);
		}
		ZaTabView.XFormModifiers["ZaTaskContentView"].push(ZaVersionCheck.taskContentViewXFormModifier);


		ZaTaskContentView.postLoadVersionUpdateInfo = function() {
			if( !ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.SOFTWARE_UPDATES_VIEW] &&
				!ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.CARTE_BLANCHE_UI]) {
				return;
			}

			if (this._versionCheck == null) {
				this._versionCheck = new ZaVersionCheck();
			}
			this._versionCheck.load();
			ZaTaskContentView.updateVersionUpdateInfo(this._versionCheck);
		}

		ZaTaskContentView.updateVersionUpdateInfo = function(versionCheck) {
			if( !ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.SOFTWARE_UPDATES_VIEW] &&
				!ZaSettings.ENABLED_UI_COMPONENTS[ZaSettings.CARTE_BLANCHE_UI]) {
				return;
			}

			var canShow = false;
			var msg = "";
			var hasError = (versionCheck.errorMsg != "");
			var isAvailable = versionCheck.isAvailable;
			var releaseNotesURL = "";
			var downloadUrl = "";

			if (hasError) {
				canShow = true;
				msg = com_zimbra_adminversioncheck.WARNING_CURRENT_ATTEMPT_FAILED;
				//TODO: let user can see the this._versionCheck.errorMsg as detail, after he clicking the msg;
			} else if (isAvailable && versionCheck.eligibleUpdate) {
				canShow = true;
				var banner = ZaVersionCheck.getUpdateBannerInfo(versionCheck.eligibleUpdate);
				msg = banner.message;
				//msg = "Zimbra 8.1 is available"; //test
				releaseNotesURL = banner.releaseNotesURL;
				downloadUrl = banner.downloadUrl;
			}

			var taskController = ZaZimbraAdmin.getInstance().getTaskController();
			taskController.setInstanceValue(msg, ZaTask.A2_versionUpdateMessage);
			taskController.setInstanceValue(canShow, ZaTask.A2_versionCanBeShown);
			taskController.setInstanceValue(isAvailable, ZaTask.A2_versionUpdateAvailable);
			taskController.setInstanceValue(hasError, ZaTask.A2_versionHasError);
			taskController.setInstanceValue(releaseNotesURL, ZaTask.A2_versionReleaseNotesURL);
			taskController.setInstanceValue(downloadUrl, ZaTask.A2_versionDownloadUrl);

			if (canShow) {
				taskController.increaseNotificationCount(ZaTask.A2_versionUpdateMessage);
			} else {
				taskController.decreaseNotificationCount(ZaTask.A2_versionUpdateMessage);
			}
		}


		if ( ZaTask.postLoadDataFunction != null ){
			ZaTask.postLoadDataFunction.push( ZaTaskContentView.postLoadVersionUpdateInfo );
		}
	}
}

}

