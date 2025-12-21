import React, { useRef, useState } from 'react';
import type { PlayerData } from './PlayerForm';
import { parseCSV, validateImportedPlayers } from '../utils/csvImporter';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  CircularProgress,
  useTheme,
} from '@mui/material';

type CSVImportDialogProps = {
  open: boolean;
  onClose: () => void;
  onImport: (players: PlayerData[]) => void;
};

const CSVImportDialog: React.FC<CSVImportDialogProps> = ({ open, onClose, onImport }) => {
  const theme = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parsedPlayers, setParsedPlayers] = useState<PlayerData[]>([]);
  const [parseErrors, setParseErrors] = useState<Record<string, string[]>>({});
  const [validationErrors, setValidationErrors] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(false);
  const [fileSelected, setFileSelected] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setFileSelected(true);
    setParseErrors({});
    setValidationErrors({});

    try {
      const content = await file.text();
      const results = parseCSV(content);

      // Separate players and errors
      const players: PlayerData[] = [];
      const errors: Record<string, string[]> = {};

      results.forEach((result, idx) => {
        if (result.parseErrors.length > 0) {
          errors[`row-${idx + 2}`] = result.parseErrors;
        } else {
          players.push(result.player);
        }
      });

      // Validate players
      const validationErrs = validateImportedPlayers(players);

      setParsedPlayers(players);
      setParseErrors(errors);
      setValidationErrors(validationErrs);
    } catch (error) {
      setParseErrors({
        file: [error instanceof Error ? error.message : 'Failed to read file'],
      });
      setParsedPlayers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = () => {
    if (parsedPlayers.length === 0) return;

    // Filter out players with validation errors
    const validPlayers = parsedPlayers.filter((p) => !validationErrors[p.id]);
    onImport(validPlayers);
    handleClose();
  };

  const handleClose = () => {
    setParsedPlayers([]);
    setParseErrors({});
    setValidationErrors({});
    setFileSelected(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  };

  const hasErrors = Object.keys(parseErrors).length > 0 || Object.keys(validationErrors).length > 0;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Import Players from CSV</DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 2 }}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            aria-label="csv"
            data-testid="csv-file-input"
            style={{ display: 'block', marginTop: 8 }}
          />
        </Box>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
            <CircularProgress />
          </Box>
        )}

        {parseErrors.file && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {parseErrors.file.join('; ')}
          </Alert>
        )}

        {parseErrors && Object.keys(parseErrors).length > 0 && !parseErrors.file && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Parsing Errors:
            </Typography>
            {Object.entries(parseErrors).map(([key, errors]) => (
              <Typography key={key} variant="body2" sx={{ ml: 2 }}>
                {key}: {errors.join('; ')}
              </Typography>
            ))}
          </Alert>
        )}

        {validationErrors && Object.keys(validationErrors).length > 0 && (
          <Alert severity="error" sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Validation Errors:
            </Typography>
            {Object.entries(validationErrors).map(([key, errors]) => (
              <Typography key={key} variant="body2" sx={{ ml: 2 }}>
                {key}: {errors.join('; ')}
              </Typography>
            ))}
          </Alert>
        )}

        {parsedPlayers.length > 0 && (
          <>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: 600 }}>
              Preview ({parsedPlayers.length} players):
            </Typography>
            <Box sx={{ overflowX: 'auto' }}>
              <Table size="small">
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor:
                        theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : '#f5f5f5',
                    }}
                  >
                    <TableCell>Name</TableCell>
                    <TableCell align="right">TR</TableCell>
                    <TableCell align="right">Awards</TableCell>
                    <TableCell align="right">Milestones</TableCell>
                    <TableCell align="right">Greeneries</TableCell>
                    <TableCell align="right">Cities</TableCell>
                    <TableCell align="right">VP</TableCell>
                    <TableCell align="right">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {parsedPlayers.map((player, idx) => (
                    <TableRow key={player.id} data-testid={`player-form-${idx}`}>
                      <TableCell>{player.name}</TableCell>
                      <TableCell align="right">{player.terraformingRating}</TableCell>
                      <TableCell align="right">{player.awards}</TableCell>
                      <TableCell align="right">{player.milestones}</TableCell>
                      <TableCell align="right">{player.greeneries}</TableCell>
                      <TableCell align="right">{player.cities}</TableCell>
                      <TableCell align="right">{player.victoryPoints}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>
                        {player.total}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </>
        )}

        {fileSelected &&
          !loading &&
          parsedPlayers.length === 0 &&
          Object.keys(parseErrors).length === 0 && (
            <Typography color="textSecondary">No valid players found in CSV.</Typography>
          )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleImport}
          variant="contained"
          color="primary"
          disabled={parsedPlayers.length === 0 || loading || hasErrors}
        >
          Import
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CSVImportDialog;
