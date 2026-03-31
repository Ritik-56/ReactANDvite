function renderelement(reactelement,container){
    // const element = document.createElement(reactelement.type);
    // element.setAttribute('href',reactelement.props.href);
    // element.setAttribute('target',reactelement.props.target);
    // element.innerHTML = reactelement.children;
    // container.appendChild(element);

    const element = document.createElement(reactelement.type);
    for (const prop in reactelement.props) {
       element.setAttribute(prop, reactelement.props[prop])
}
    element.innerHTML = reactelement.children;
    container.appendChild(element);
}

const reactelement={
    type:'a',
    props:{
        href:'https://www.youtube.com',
        target:'_blank'
    },
    children:"click here to visit youtube"
}

const maincontainer = document.getElementById('root');

renderelement(reactelement,maincontainer);