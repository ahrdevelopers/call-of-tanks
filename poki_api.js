
var interstitialAdCalled = false;
var rewardedAdCalled = false;
var isGameLoaded = false;
var adBlockerEnabled = false;
var pokiSDKReady = true; 


function onPageReady()
{
	console.log("Page Loaded");
}

function Update_LoadingProgress(progress)
{
	var totalSizeInKBs = 12500;
	if(!pokiSDKReady)
		return;
	console.log(progress);
	var data = {};
	data.percentageDone = progress;
	data.kbLoaded = Math.floor(totalSizeInKBs * progress);
	data.kbTotal = totalSizeInKBs;
}
function onGameStarted()
{
  if(isGameLoaded)
    return;
  console.log("Game Loaded");
  isGameLoaded = true;
  if(pokiSDKReady)
  	PokiSDK.gameLoadingFinished();	
}
function onMatchStarted() {
  console.log("Match Started");
  if(pokiSDKReady)
    PokiSDK.gameplayStart();
}
function onMatchEnded() {
	console.log("Match Ended");
	if(pokiSDKReady)
    PokiSDK.gameplayStop();
}

function showAds()
{
  interstitialAdCalled = true;
  if(pokiSDKReady)
  {
  	if(!adBlockerEnabled)
  	{
  		PokiSDK.commercialBreak()
  	.then(
  	    () => { //you can also use a normal function here
  	        console.log('End of commercial break');
  	        onInterstitialAdServed();
  	    }
  	)
  	.catch(
  	    () => {
  	        onInterstitialAdServed();
  	    }   
  	);
  }
  else
  	onInterstitialAdServed();
  }
  else
  	onInterstitialAdServed();
}
function onInterstitialAdServed()
{
	interstitialAdCalled = false;
	unityGame.SendMessage('AdsManager', 'onInterstitialAdServed');
	document.querySelector("canvas").focus();
	
}
function onRewardedAdServed()
{
	rewardedAdCalled = false;
	unityGame.SendMessage('AdsManager', 'onRewarededAdServed');
	document.querySelector("canvas").focus();
}
function HappyTime(intensity)
{
  console.log("Happy Time <" +intensity + ">");
  if(pokiSDKReady)
  	PokiSDK.happyTime(intensity);

}


function showRewardedAd()
{
  if(rewardedAdCalled)
		return;
  rewardedAdCalled = true;
  PokiSDK.rewardedBreak().then(
    () => {
      onRewardedAdServed();
      console.log("Video Ad Finished");
    }
    );
}