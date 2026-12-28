rm -rf packages/ae
cp -r ../one-app-mono/packages/all3 packages/ae
cd packages/ae
git checkout ae/staging
rm -rf .git
cd ../../
echo "Successfully replaced ae"

rm -rf packages/all3
cp -r ../one-app-mono/packages/all3 packages/all3
cd packages/all3
git checkout all3/staging
rm -rf .git
cd ../../
echo "Successfully replaced all3"

rm -rf packages/amc
cp -r ../one-app-mono/packages/all3 packages/amc
cd packages/amc
git checkout amc/staging
rm -rf .git
cd ../../
echo "Successfully replaced amc"

rm -rf packages/banijay
cp -r ../one-app-mono/packages/all3 packages/banijay
cd packages/banijay
git checkout banijay/staging
rm -rf .git
cd ../../
echo "Successfully replaced banijay"

rm -rf packages/cineflix
cp -r ../one-app-mono/packages/all3 packages/cineflix
cd packages/cineflix
git checkout cineflix/staging
rm -rf .git
cd ../../
echo "Successfully replaced cineflix"

rm -rf packages/demo
cp -r ../one-app-mono/packages/all3 packages/demo
cd packages/demo
git checkout demo/staging
rm -rf .git
cd ../../
echo "Successfully replaced demo"

rm -rf packages/drg
cp -r ../one-app-mono/packages/all3 packages/drg
cd packages/drg
git checkout drg/staging
rm -rf .git
cd ../../
echo "Successfully replaced drg"

rm -rf packages/itv
cp -r ../one-app-mono/packages/all3 packages/itv
cd packages/itv
git checkout itv/staging
rm -rf .git
cd ../../
echo "Successfully replaced itv"

rm -rf packages/keshet
cp -r ../one-app-mono/packages/all3 packages/keshet
cd packages/keshet
git checkout keshet/staging
rm -rf .git
cd ../../
echo "Successfully replaced keshet"

rm -rf packages/rtv
cp -r ../one-app-mono/packages/all3 packages/rtv
cd packages/rtv
git checkout staging
rm -rf .git
cd ../../
echo "Successfully replaced rtv"

rm -rf packages/sky
cp -r ../one-app-mono/packages/all3 packages/sky
cd packages/sky
git checkout sky/staging
rm -rf .git
cd ../../
echo "Successfully replaced sky"

