import { mockGifs } from "./mock-data/gifs.mock";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { GifList } from "./gifs/components/GifList";

export const GifsApp = () => {
  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Descubre y comparte el gif perfecto"
      />

      {/* Search */}
      <SearchBar placeholder="Busca lo que quieras" buttonText="Buscar" />

      {/* Busquedas previas */}
      <PreviousSearches
        titleText="Búsquedas previas"
        searches={["Goku", "Dragon Ball Z"]}
      />

      {/* Gifs */}
      <GifList gifs={mockGifs} />
    </>
  );
};
