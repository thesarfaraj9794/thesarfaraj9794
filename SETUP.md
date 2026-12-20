# Profile setup

1. Extract the ZIP and merge its contents into the root of thesarfaraj9794/thesarfaraj9794. Replace README.md and keep your other existing files, including the snake and 3D city workflows. Include the hidden .github folder.
2. Commit to main. Under Actions, select Refresh profile activity and run it once. It then runs every six hours. The built-in token needs contents write access and permission to push to main. No personal token is required.
3. Open docs/index.html locally. Drag the stack horizontally or click Separate layers. For hosting, select Settings → Pages → Deploy from a branch → main → /docs. After deployment, replace the README’s 3D portfolio source link with the live URL shown by Pages.
4. The activity chart uses GitHub’s contribution dates, with today determined in India. A blank today preserves yesterday’s streak. The best and current streaks use a rolling 365-day window. The API view is supplemented by owner-confirmed daily counts. The card keeps its previous values if the query fails.

## Calendar reconciliation

The profile screenshot shows 2 contributions on 18 December 2026. The public calendar returned zero for that date. scripts/confirmed-days.json records that date and count. Each refresh takes the larger of the API value and the confirmed count for that date. This avoids double counting if GitHub later reports the same activity. Remove the entry to return to API-only reporting. This changes only the custom card.

Three.js r160 and GSAP 3.13.0 are bundled locally. Their license notices are in docs/vendor.
