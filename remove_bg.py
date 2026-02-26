from PIL import Image

def remove_bg(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    newData = []
    # Remove black-ish pixels by changing their alpha to 0
    for item in datas:
        # Check if the pixel is dark (black background)
        if item[0] < 30 and item[1] < 30 and item[2] < 30:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)

    img.putdata(newData)
    img.save(output_path, "PNG")

remove_bg(r'C:\Users\mert\.gemini\antigravity\brain\4dcb54c4-0027-48a5-88c6-a359d0f4a950\zeus_god_black_bg_1772114389659.png', r'C:\Users\mert\.gemini\antigravity\scratch\arc-casino\zeus.png')
