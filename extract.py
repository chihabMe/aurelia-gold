import json
import re

with open('real_home.html', 'r') as f:
    content = f.read()

# Extract everything between tailwind.config = { ... };
match = re.search(r'tailwind\.config\s*=\s*({.*?});\s*</script>', content, re.DOTALL)
if not match:
    print("No config found")
    exit(1)

config_str = match.group(1)

# The config is not strictly JSON, it has unquoted keys potentially or single quotes.
# Oh actually in the HTML it looks like valid JSON for the object part? Let's check.
# Looking at the file, the keys like "colors" are quoted.
# Let's just use JS evaluation in Node.js instead since it's JS.
