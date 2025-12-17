###### in this document you will learn how to use the components so good luck ######

# ------------------------------------------------------ Text ------------------------------------------------------ #

## PROPS

1. as          Defines which HTML element to render.
2. align       Controls the text alignment.
3. variant     Controls the visual style or “type” of the text.
4. weight      Controls font weight.
5. color       Controls text color based on your design system.
6. children    Everything inside the component — your actual text content.

## Example Usage

<Text as="span" variant="title1" weight="heavy" align="center" color="light-opaque-primary">
    Hello world 
</Text>

## actions 
there is no actions here in Text

# ----------------------------------------------------- Button ----------------------------------------------------- #

## PROPS 

1. mode        Defines the overall type of button.
2. variant     Controls the color styling.
3. size        Controls the size of the button.
4. shape       Controls the border shape.
5. disabled    A boolean that disables the button.
6. icon        Pass any icon component (e.g. from react-icons) to render it inside the button.
7. icon_pos    Controls where the icon appears.
8. onClick     function to call when button is clicked.
9. children    The text or inner content of the button.

## Example Usages

<Button mode="default" variant="primary" size="l" shape="circle" icon={FaHome} icon_pos="left" disabled={true}>Submit</Button>

## actions 

if you want to do something if the button is clicked:

    const clicked = () => {console.log("click me!!");};

   <Button mode='menu' onClick={clicked}>hello</Button>

If you want to make any button behave like a link, you have two options :

1) if the link will send you to one of the pages inside the app:
    import { useNavigate } from "react-router-dom"; //don't forget it 

    <Button onClick={() => navigate("/profile")}>
        Go Profile
    </Button>

2) if the link will send you to external website

    <Button variant='link' onClick={() => window.open("https://google.com", "_blank")}>
        Google
    </Button>

# ----------------------------------------------------- Divider ---------------------------------------------------- #

## PROPS 

1. variant     Controls the color styling.

## Example Usages

<div style={{width : '500px'}}><Divider variant='5'></Divider></div>

note : make sure your divider is inside a div and make it's width as you want, 
because the divider will be 100% width of div width

## actions 
there is no actions here in Divider

# ---------------------------------------------------- Checkbox ---------------------------------------------------- #

## PROPS

1. size        Controls the size of the Checkbox.
2. shape       Controls the border shape.
3. disabled    A boolean that disables the Checkbox.
4. value       the value of this checkbox.
5. selected    the currently selected value in the group.
6. onClick     function to call when checkbox is clicked.
7. children    The text or inner content of the checkbox.

## Example Usages

   <Checkbox size='s' shape='circle'> 
       <Text weight='bold' variant='larg-title'>apple </Text> 
    </Checkbox><br/>

## actions 

if u want to use Check box there is 6 ways :

1) if u want to use a single Checkbox only and make it not toggle:

    const [selectedFruit, setSelectedFruit] = useState(false);

    <Checkbox size='s' shape='circle' value={true}  selected={selectedFruit} onClick={() => setSelectedFruit(true)}> 
       <Text weight='bold' variant='larg-title'>apple </Text> 
    </Checkbox><br/>
    
    <div style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
        Status: {selectedFruit ? `${selectedFruit} ✅` : "pls choose one fruit ❌"}
    </div><br/>  

2) if u want to use a single Checkbox only and make it toggle:

    const [selectedFruit, setSelectedFruit] = useState(false);

    const handle = () => {setSelectedFruit(!selectedFruit);};

    <Checkbox size='s' shape='circle' value={true}  selected={selectedFruit} onClick={handle}> 
       <Text weight='bold' variant='larg-title'>apple </Text> 
    </Checkbox><br/>
    
    <div style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
        Status: {selectedFruit ? `${selectedFruit} ✅` : "pls choose one fruit ❌"}
    </div><br/>  

3) if u want to use a group of Checkbox that Only one can be selected at a time and make it not toggle:

    const [selectedFruit, setSelectedFruit] = useState("apple");  

    <Checkbox size='s' shape='circle' value="apple"  selected={selectedFruit} onClick={() => setSelectedFruit("apple")} > 
       <Text weight='bold' variant='larg-title'>apple </Text> 
    </Checkbox><br/>
    <Checkbox size='s' shape='circle' value="orange" selected={selectedFruit} onClick={() => setSelectedFruit("orange")} > 
       <Text weight='bold' variant='larg-title'>orange</Text> 
    </Checkbox><br/>
    <Checkbox size='s' shape='circle' value="mango"  selected={selectedFruit} onClick={() => setSelectedFruit("mango")} > 
       <Text weight='bold' variant='larg-title'>mango </Text> 
    </Checkbox><br/>
    {/*Live status */}
    <div style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
        Status: {selectedFruit ? `${selectedFruit} ✅` : "pls choose one fruit ❌"}
    </div><br/>

4) if u want to use a group of Checkbox that Only one can be selected at a time and make it toggle:

    const [selectedFruit, setSelectedFruit] = useState("apple");  
  
    const click = (name) => {
      (selectedFruit === name)? setSelectedFruit(""):setSelectedFruit(name);
    };

    <Checkbox size='s' shape='circle' value="apple"  selected={selectedFruit} onClick={() => click("apple")} > 
       <Text weight='bold' variant='larg-title'>apple </Text> 
    </Checkbox><br/>
    <Checkbox size='s' shape='circle' value="orange" selected={selectedFruit} onClick={() => click("orange")} > 
       <Text weight='bold' variant='larg-title'>orange</Text> 
    </Checkbox><br/>
    <Checkbox size='s' shape='circle' value="mango"  selected={selectedFruit} onClick={() => click("mango")} > 
       <Text weight='bold' variant='larg-title'>mango </Text> 
    </Checkbox><br/>
    {/*Live status */}
    <div style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
       Status: {selectedFruit ? `${selectedFruit} ✅` : "pls choose one fruit ❌"}
    </div><br/>

5) if u want to use a group of Checkbox that multiple one can be selected and make them not toggle:

    const [selectedFruit, setSelectedFruit] = useState(new Set());

    const click = (name) => {
       setSelectedFruit(prev => new Set(prev).add(name)); 
    };

    <Checkbox size='s' shape='circle' value={true} selected={selectedFruit.has("apple")} onClick={() => click("apple")} >
       <Text weight='bold' variant='larg-title'>apple </Text>
    </Checkbox><br />
    <Checkbox size='s' shape='circle' value={true} selected={selectedFruit.has("orange")} onClick={() => click("orange")} >
       <Text weight='bold' variant='larg-title'>orange</Text>
    </Checkbox><br />
    <Checkbox size='s' shape='circle' value={true} selected={selectedFruit.has("mango")} onClick={() => click("mango")} >
       <Text weight='bold' variant='larg-title'>mango </Text>
    </Checkbox><br />
    {/*Live status */}
    <div style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
        Status: {selectedFruit.size > 0? [...selectedFruit].join(", ") + "✅" : "pls choose one fruit ❌"}
    </div><br />

note : u can use array here it's also correct but i used set because :
1. No duplicates 
2. Fast lookup (set.has(value) is O(1)) 
3. Fast insertion (set.add(value) is O(1))
4. Fast delete (set.delete(value) is O(1))
5. Order is guaranteed (insertion order)
but remember that before coverting to json, JSON has no “Set” type so u will lose ur data,
so make sure to covert it to array: const array = [...selectedFruit];

6) if u want to use a group of Checkbox that multiple one can be selected and make them toggle:

    const [selectedFruit, setSelectedFruit] = useState(new Set());

    const click = (name) => {
        setSelectedFruit(prev => {
            const newSet = new Set(prev);
            newSet.has(name) ? newSet.delete(name) : newSet.add(name);
            return newSet;
        });
    };

    <Checkbox size='s' shape='circle' value={true} selected={selectedFruit.has("apple")} onClick={() => click("apple")} >
       <Text weight='bold' variant='larg-title'>apple </Text>
    </Checkbox><br />
    <Checkbox size='s' shape='circle' value={true} selected={selectedFruit.has("orange")} onClick={() => click("orange")} >
       <Text weight='bold' variant='larg-title'>orange</Text>
    </Checkbox><br />
    <Checkbox size='s' shape='circle' value={true} selected={selectedFruit.has("mango")} onClick={() => click("mango")} >
       <Text weight='bold' variant='larg-title'>mango </Text>
    </Checkbox><br />
    {/*Live status */}
    <div style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
       Status: {selectedFruit.size > 0? [...selectedFruit].join(", ") + "✅" : "pls choose one fruit ❌"}
    </div><br />

note : read the note in point 5.

# -------------------------------------------------- Radio Button -------------------------------------------------- #

## PROPS

1. size        Controls the size of the radio button.
2. shape       Controls the border shape.
3. disabled    A boolean that disables the radio button.
4. value       the value of this radio button.
5. selected    the currently selected value in the group.
6. onClick     function to call when radio button is clicked.
7. children    The text or inner content of the radio button.

## Example Usages

   <RadioButton size='s' shape='circle'> 
       <Text weight='bold' variant='larg-title'>apple </Text> 
   </RadioButton><br/>

## actions 
   same as Checkbox, so there is no need to write it again here

# ----------------------------------------------------- Switch ----------------------------------------------------- #

## PROPS

1. variant     Controls the color styling.
2. size        Controls the size of the Switch.
3. disabled    A boolean that disables the Switch.
4. value       the value of this Switch.
5. selected    the currently selected value in the group.
6. onClick     function to call when Switch is clicked.
7. children    The text or inner content of the Switch.

## Example Usages

   <RadioButton size='s' shape='circle'> 
       <Text weight='bold' variant='larg-title'>apple </Text> 
   </RadioButton><br/>

## actions 
   same as Checkbox, so there is no need to write it again here