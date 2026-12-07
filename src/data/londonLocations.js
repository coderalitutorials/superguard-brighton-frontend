// District, neighbourhood, suburb, town and village names from the published London areas table.
// Source: https://en.wikipedia.org/wiki/List_of_areas_of_London
const areasByBorough = {
  "Barking and Dagenham": ["Barking","Barking Riverside","Beam Park","Becontree","Becontree Heath","Castle Green","Chadwell Heath","Creekmouth","Dagenham","Marks Gate","Rush Green","Thames View","Upney"],
  "Barnet": ["Arkley","Barnet","Barnet Gate","Brent Cross","Brunswick Park","Burnt Oak","Burroughs, The","Childs Hill","Chipping Barnet","Church End","Cockfosters","Colindale","Colney Hatch","Cricklewood","East Barnet","East Finchley","Edgware","Finchley","Friern Barnet","Golders Green","Grahame Park","Hale, The","Hampstead Garden Suburb","Hendon","High Barnet","Hyde, The","Mill Hill","Monken Hadley","Muswell Hill","New Barnet","New Southgate","North Finchley","Oakleigh Park","Osidge","Temple Fortune","Totteridge","West Hendon","Whetstone","Woodside Park"],
  "Bexley": ["Abbey Wood","Albany Park","Barnehurst","Barnes Cray","Belvedere","Bexley","Bexley New Town","Bexley Village","Bexleyheath","Blackfen","Blendon","Crayford","Crook Log","Crossness","East Wickham","Erith","Falconwood","Foots Cray","Lamorbey","Lessness Heath","Longlands","North Cray","North End","Northumberland Heath","Old Bexley","Ruxley","Sidcup","Slade Green","Thamesmead","Upper Ruxley","Upton","Welling","West Heath"],
  "Brent": ["Alperton","Brent Park","Brondesbury","Church End","Cricklewood","Dollis Hill","Harlesden","Kensal Green","Kenton","Kilburn","Kingsbury","Neasden","Park Royal","Preston","Queen's Park","Queensbury","Stonebridge","Sudbury","Tokyngton","Wembley","Wembley Park","Willesden"],
  "Bromley": ["Anerley","Aperfield","Beckenham","Berry's Green","Bickley","Biggin Hill","Bromley","Bromley Common","Chelsfield","Chislehurst","Coldblow","Coney Hall","Crystal Palace","Cudham","Derry Downs","Downe","Eden Park","Elmers End","Elmstead","Goddington","Hayes","Hazelwood","Horns Green","Keston","Kevington","Leaves Green","Locksbottom","Lower Sydenham","Luxted","Mottingham","Orpington","Penge","Petts Wood","Plaistow","Pratt's Bottom","Ruxley","Single Street","South Street","Southborough","St Mary Cray","St Paul's Cray","Sundridge","Sydenham","Upper Ruxley","Upper Sydenham","West Wickham","Widmore","Widmore Green"],
  "Camden": ["Belsize Park","Bloomsbury","Camden Town","Chalk Farm","Clerkenwell","Covent Garden","Euston","Fitzrovia","Frognal","Gospel Oak","Hampstead","Highgate","Holborn","Kentish Town","Kilburn","King's Cross","North End","Primrose Hill","Somers Town","St Giles","St Pancras","Swiss Cottage","West Hampstead"],
  "City of London": ["Aldgate","Barbican","Blackfriars","Farringdon","Holborn","Temple"],
  "Croydon": ["Addington","Addiscombe","Coombe","Coulsdon","Croydon","Forestdale","Hamsey Green","Kenley","New Addington","Norbury","Old Coulsdon","Purley","Riddlesdown","Sanderstead","Selhurst","Selsdon","Shirley","South Croydon","South Norwood","Thornton Heath","Upper Norwood","Waddon","Woodside"],
  "Ealing": ["Acton","Acton Green","Bedford Park","Chiswick","Ealing","Greenford","Hanwell","Northolt","Norwood Green","Park Royal","Perivale","Southall","Sudbury","West Ealing"],
  "Enfield": ["Arnos Grove","Botany Bay","Brimsdown","Bulls Cross","Bullsmoor","Bush Hill Park","Cockfosters","Crews Hill","Edmonton","Enfield","Enfield Highway","Enfield Lock","Enfield Wash","Freezywater","Gordon Hill","Grange Park","Hadley Wood","Palmers Green","Ponders End","Southgate","Winchmore Hill"],
  "Greenwich": ["Abbey Wood","Blackheath Royal Standard","Charlton","Eltham","Falconwood","Greenwich","Horn Park","Kidbrooke","Maze Hill","Middle Park","Mottingham","New Eltham","Plumstead","Shooter's Hill","Thamesmead","Well Hall","Westcombe Park","Woolwich"],
  "Hackney": ["Dalston","De Beauvoir Town","Hackney","Hackney Central","Hackney Marshes","Hackney Wick","Haggerston","Homerton","Hoxton","Lea Bridge","Lower Clapton","Manor House","Shacklewell","Shoreditch","South Hackney","Stamford Hill","Stoke Newington","Upper Clapton","West Hackney"],
  "Hammersmith and Fulham": ["Acton","Brompton","Fulham","Hammersmith","Old Oak Common","Parsons Green","Sands End","Shepherd's Bush","West Kensington","White City","Wormwood Scrubs"],
  "Haringey": ["Bounds Green","Bowes Park","Crouch End","Finsbury Park","Fortis Green","Harringay","Highgate","Hornsey","Muswell Hill","Northumberland Park","Seven Sisters","South Tottenham","Stroud Green","Tottenham","Tottenham Green","Tottenham Hale","Turnpike Lane","West Green","Wood Green"],
  "Harrow": ["Belmont","Harrow","Harrow on the Hill","Harrow Weald","Hatch End","Kenton","North Harrow","Pinner","Queensbury","Rayners Lane","South Harrow","Stanmore","Sudbury","Wealdstone","West Harrow"],
  "Havering": ["Ardleigh Green","Beam Park","Chase Cross","Collier Row","Cranham","Elm Park","Emerson Park","Gallows Corner","Gidea Park","Harold Hill","Harold Park","Harold Wood","Havering-atte-Bower","Hornchurch","Noak Hill","North Ockendon","Rainham","Romford","Rush Green","South Hornchurch","Upminster","Upminster Bridge","Wennington"],
  "Hillingdon": ["Cowley","Eastcote","Harefield","Harlington","Harmondsworth","Hayes","Hillingdon","Ickenham","Longford","Northwood","Ruislip","Sipson","South Ruislip","Uxbridge","West Drayton","Yeading","Yiewsley"],
  "Hounslow": ["Brentford","Chiswick","Cranford","East Bedfont","Feltham","Grove Park","Gunnersbury","Hanworth","Hatton","Heston","Hounslow","Isleworth","Lampton","Old Chiswick","Osterley","Woodlands"],
  "Islington": ["Angel","Archway","Barnsbury","Canonbury","Clerkenwell","Farringdon","Finsbury","Finsbury Park","Highbury","Highgate","Holloway","Islington","Pentonville","St Luke's","Tufnell Park","Upper Holloway"],
  "Kensington and Chelsea": ["Brompton","Chelsea","Earls Court","Holland Park","Kensington","North Kensington","Notting Hill","South Kensington","West Brompton"],
  "Kingston upon Thames": ["Berrylands","Chessington","Coombe","Hook","Kingston upon Thames","Kingston Vale","Malden Rushett","Motspur Park","New Malden","Norbiton","Old Malden","Surbiton","Tolworth","Worcester Park"],
  "Lambeth": ["Brixton","Clapham","Dulwich","Gipsy Hill","Herne Hill","Kennington","Lambeth","Oval","Stockwell","Streatham","Tulse Hill","Vauxhall","West Dulwich","West Norwood"],
  "Lewisham": ["Bell Green","Bellingham","Blackheath","Brockley","Catford","Chinbrook","Crofton Park","Deptford","Downham","Forest Hill","Grove Park","Hither Green","Honor Oak","Horn Park","Ladywell","Lee","Lewisham","Lower Sydenham","Mottingham","New Cross","Southend","St Johns","Sydenham","Sydenham Hill","Upper Sydenham"],
  "Merton": ["Colliers Wood","Lower Morden","Merton Park","Mitcham","Morden","Morden Park","Raynes Park","South Wimbledon","St Helier","Wimbledon"],
  "Newham": ["Beckton","Canning Town","Custom House","East Ham","Forest Gate","Little Ilford","Manor Park","Maryland","North Woolwich","Plaistow","Silvertown","Stratford","Stratford City","Upton Park","West Ham"],
  "Redbridge": ["Aldborough Hatch","Barkingside","Chadwell Heath","Clayhall","Gants Hill","Goodmayes","Hainault","Ilford","Loxford","Newbury Park","Redbridge","Seven Kings","Snaresbrook","South Woodford","Wanstead","Woodford","Woodford Bridge","Woodford Green","Woodford Wells"],
  "Richmond upon Thames": ["Barnes","Castelnau","East Sheen","Eel Pie Island","Fulwell","Ham","Hampton","Hampton Hill","Hampton Wick","Kew","Mortlake","North Sheen","Petersham","Richmond","St Margarets","Strawberry Hill","Teddington","Twickenham","Whitton"],
  "Southwark": ["Bankside","Bermondsey","Camberwell","Denmark Hill","Dulwich","Dulwich Village","East Dulwich","Elephant and Castle","Herne Hill","Kennington","Newington","Nunhead","Peckham","Rotherhithe","Southwark","Surrey Quays","Sydenham Hill","Walworth","West Dulwich"],
  "Sutton": ["Beddington","Belmont","Carshalton","Cheam","Sutton","Wallington","Worcester Park"],
  "Tower Hamlets": ["Bethnal Green","Blackwall","Bow","Bromley","Bromley-by-Bow","Cambridge Heath","Canary Wharf","Cubitt Town","Isle of Dogs","Leamouth","Limehouse","Mile End","Millwall","Old Ford","Poplar","Ratcliff","Shadwell","Spitalfields","Stepney","Tower Hill","Wapping","Whitechapel"],
  "Waltham Forest": ["Cann Hall","Chingford","Highams Park","Leyton","Leytonstone","Snaresbrook","Upper Walthamstow","Walthamstow","Walthamstow Village"],
  "Wandsworth": ["Balham","Battersea","Clapham","Clapham Junction","Earlsfield","Nine Elms","Putney","Roehampton","Southfields","Tooting","Tooting Bec","Wandsworth"],
  "Westminster": ["Aldwych","Bayswater","Belgravia","Charing Cross","Chinatown","Covent Garden","Fitzrovia","Kilburn","Knightsbridge","Lisson Grove","Little Venice","Maida Vale","Marylebone","Mayfair","Millbank","Paddington","Pimlico","Queen's Park","Soho","St James's","St John's Wood","St Marylebone","Temple","Westminster"],
};

export const londonLocations = [
  ["Barking and Dagenham", "barking-and-dagenham"],
  ["Barnet", "barnet"],
  ["Bexley", "bexley"],
  ["Brent", "brent"],
  ["Bromley", "bromley"],
  ["Camden", "camden"],
  ["City of London", "city-of-london"],
  ["Croydon", "croydon"],
  ["Ealing", "ealing"],
  ["Enfield", "enfield"],
  ["Greenwich", "greenwich"],
  ["Hackney", "hackney"],
  ["Hammersmith and Fulham", "hammersmith-and-fulham"],
  ["Haringey", "haringey"],
  ["Harrow", "harrow"],
  ["Havering", "havering"],
  ["Hillingdon", "hillingdon"],
  ["Hounslow", "hounslow"],
  ["Islington", "islington"],
  ["Kensington and Chelsea", "kensington-and-chelsea"],
  ["Kingston upon Thames", "kingston-upon-thames"],
  ["Lambeth", "lambeth"],
  ["Lewisham", "lewisham"],
  ["Merton", "merton"],
  ["Newham", "newham"],
  ["Redbridge", "redbridge"],
  ["Richmond upon Thames", "richmond-upon-thames"],
  ["Southwark", "southwark"],
  ["Sutton", "sutton"],
  ["Tower Hamlets", "tower-hamlets"],
  ["Waltham Forest", "waltham-forest"],
  ["Wandsworth", "wandsworth"],
  ["Westminster", "westminster"],
].map(([name, slug]) => ({ name, slug, path: `/our-locations/${slug}/`, areas: areasByBorough[name] }));

export const locationsMetadata = {
  path: "/our-locations/",
  title: "London Pest Control Areas We Cover | Superguard Pest Control UK",
  description: "Find Superguard pest control coverage across all 32 London boroughs and the City of London. Residential and commercial enquiries welcome.",
};

const neighbourhoodSlug = (name) => name
  .toLowerCase()
  .replace(/['’]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const areasByName = new Map();
for (const borough of londonLocations) {
  for (const name of borough.areas) {
    const parents = areasByName.get(name) ?? [];
    parents.push({ name: borough.name, path: borough.path });
    areasByName.set(name, parents);
  }
}

export const londonNeighbourhoods = Array.from(areasByName, ([name, boroughs]) => {
  const slug = neighbourhoodSlug(name);
  return { name, slug, boroughs, path: `/our-locations/neighbourhoods/${slug}/` };
});

const neighbourhoodPaths = new Map(londonNeighbourhoods.map(({ name, path }) => [name, path]));

export function getNeighbourhoodPath(name) {
  return neighbourhoodPaths.get(name);
}

export const locationRoutes = [
  locationsMetadata,
  ...londonNeighbourhoods.map(({ name, path }) => ({
    path,
    title: `Pest Control in ${name}, London | Superguard Pest Control UK`,
    description: `Arrange pest control in ${name}, London. Discuss rodent inspections, bed bug treatment, bird proofing and commercial pest management with Superguard.`,
  })),
  ...londonLocations.map(({ name, path, areas }) => ({
    path,
    title: `Pest Control in ${name} | Superguard Pest Control UK`,
    description: `Pest control for homes and businesses in ${name}, including ${areas.slice(0, 2).join(" and ")}. Discuss an inspection with Superguard.`,
  })),
];