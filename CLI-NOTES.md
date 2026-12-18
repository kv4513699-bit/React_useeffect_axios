# Termux + GitHub CLI Notes

## Login Check
gh auth status
gh auth refresh -s user

## Profile Badalna CLI Se
gh api -X PATCH user -f name="Kapil Verma" -f bio="React Learner | Web Development | Bhopal" -f location="Bhopal, India"
gh api user --jq ".name, .bio, .location"

## Repo Description + Topic
gh repo edit kv4513699-bit/React_useeffect_axios --description "React useEffect and Axios practice" --add-topic react --add-topic axios
gh repo view kv4513699-bit/React_useeffect_axios
gh repo list --limit 20

## Repo Clone Karna
gh repo clone kv4513699-bit/React_useeffect_axios
cd React_useeffect_axios

## File List Dekhna
ls src
find . -type f | grep -v ".git/"

## Folder Galti Theek Karna
mv src/src/Multiplication.jsx src/
mv src/src/src/Timer.jsx src/
rm -rf src/src

## Git Pehchan Set Karna - Green Dot Ke Liye
EMAIL=$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')
git config --global user.email "$EMAIL"
git config --global user.name "Kapil Verma"

## Commit + Push - Har Baar Yahi 3
git add -A
git commit -m "kya badla wo likho"
git push

## README Banana
echo "# Title" > README.md
echo "- point" >> README.md
cat README.md

## Yaad Rakhna
- src/App.jsx sahi hai, src/src/App.jsx galat hai
- Commit main branch pe hoga tabhi green dot milega
- Photo aur pin CLI se nahi, website se hota hai
- One-time code ka screenshot kisi ko nahi bhejna
