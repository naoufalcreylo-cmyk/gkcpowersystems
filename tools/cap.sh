export MSYS_NO_PATHCONV=1
node capture.mjs ../private/apres http://127.0.0.1:4381 / /expertises/ /expertises/courant-fort/ /expertises/courant-faible/ /expertises/fluides/ /realisations/ /realisations/poste-mt-bt/ /realisations/plateau-bureaux/ /realisations/residentiel/ /realisations/pompage-tanger/ /realisations/diagnostic-electrique/ /realisations/climatisation/ /services/ /secteurs/ /zone/ /entreprise/ /contact/ /credits-photos/ /404-test/ | grep -v "^200"
node sheets.mjs 1440 r1 accueil expertises expertises_fluides
node sheets.mjs 1440 r2 secteurs realisations services entreprise
node sheets.mjs 1440 r3 zone contact realisations_plateau-bureaux realisations_residentiel 404-test
