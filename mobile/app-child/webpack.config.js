const webpack = require('@nativescript/webpack');

module.exports = (env) => {
  webpack.init(env);
  
  webpack.chainWebpack(config => {
    config.plugin('DefinePlugin').tap(args => {
      const isAndroid = env.platform === 'android';
      const isIOS = env.platform === 'ios';
      
      // Définir TOUTES les constantes de plateforme
      args[0]['__ANDROID__'] = isAndroid;
      args[0]['__IOS__'] = isIOS;
      args[0]['__APPLE__'] = isIOS;
      args[0]['__VISIONOS__'] = false;  // Important pour éviter l'erreur
      args[0]['__PLAYGROUND__'] = false;
      args[0]['__PROFILE__'] = false;
      
      // Versions globales
      args[0]['global.__ANDROID__'] = isAndroid;
      args[0]['global.__IOS__'] = isIOS;
      args[0]['global.__APPLE__'] = isIOS;
      args[0]['global.__VISIONOS__'] = false;
      args[0]['global.__PLAYGROUND__'] = false;
      args[0]['global.__PROFILE__'] = false;
      
      console.log(`Platform defines: ANDROID=${isAndroid}, IOS=${isIOS}, VISIONOS=false`);
      
      return args;
    });
  });
  
  return webpack.resolveConfig();
};