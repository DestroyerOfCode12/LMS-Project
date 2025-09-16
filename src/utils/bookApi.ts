interface GoogleBooksVolume {
  volumeInfo: {
    title?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    industryIdentifiers?: Array<{
      type: string;
      identifier: string;
    }>;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
  };
}

interface BookDetails {
  title: string;
  author: string;
  publisher: string;
  publishedYear: number;
  isbn: string;
  coverUrl?: string;
}

export const fetchBookDetails = async (isbn: string): Promise<BookDetails | null> => {
  try {
    // Clean the ISBN (remove any hyphens or spaces)
    const cleanISBN = isbn.replace(/[-\s]/g, '');
    
    // Try Google Books API first
    const googleResponse = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${cleanISBN}`
    );
    
    if (googleResponse.ok) {
      const googleData = await googleResponse.json();
      
      if (googleData.items && googleData.items.length > 0) {
        const book: GoogleBooksVolume = googleData.items[0];
        const volumeInfo = book.volumeInfo;
        
        // Extract publication year from publishedDate
        let publishedYear = new Date().getFullYear();
        if (volumeInfo.publishedDate) {
          const yearMatch = volumeInfo.publishedDate.match(/\d{4}/);
          if (yearMatch) {
            publishedYear = parseInt(yearMatch[0]);
          }
        }
        
        // Get the best available cover image
        let coverUrl = '';
        if (volumeInfo.imageLinks) {
          coverUrl = volumeInfo.imageLinks.thumbnail || volumeInfo.imageLinks.smallThumbnail || '';
          // Convert to HTTPS if needed
          if (coverUrl.startsWith('http:')) {
            coverUrl = coverUrl.replace('http:', 'https:');
          }
        }
        
        return {
          title: volumeInfo.title || '',
          author: volumeInfo.authors ? volumeInfo.authors.join(', ') : '',
          publisher: volumeInfo.publisher || '',
          publishedYear,
          isbn: cleanISBN,
          coverUrl
        };
      }
    }
    
    // If Google Books fails, try Open Library API
    const openLibraryResponse = await fetch(
      `https://openlibrary.org/api/books?bibkeys=ISBN:${cleanISBN}&format=json&jscmd=data`
    );
    
    if (openLibraryResponse.ok) {
      const openLibraryData = await openLibraryResponse.json();
      const bookKey = `ISBN:${cleanISBN}`;
      
      if (openLibraryData[bookKey]) {
        const book = openLibraryData[bookKey];
        
        let publishedYear = new Date().getFullYear();
        if (book.publish_date) {
          const yearMatch = book.publish_date.match(/\d{4}/);
          if (yearMatch) {
            publishedYear = parseInt(yearMatch[0]);
          }
        }
        
        return {
          title: book.title || '',
          author: book.authors ? book.authors.map((a: any) => a.name).join(', ') : '',
          publisher: book.publishers ? book.publishers[0].name : '',
          publishedYear,
          isbn: cleanISBN,
          coverUrl: book.cover ? book.cover.medium || book.cover.small || book.cover.large : ''
        };
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching book details:', error);
    return null;
  }
};